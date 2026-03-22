import { createContext, useMemo, useState } from "react";
import { toast } from 'react-toastify'
import { productData } from "../Data/data";
export const ShopContext = createContext(null)

export default function ShopContextProvider({ children }) {
      // products
      const [products, setProducts] = useState(productData)
      // cart
      const [cart, setCart] = useState([])
      // total
      const total = useMemo(() => {
            return cart.reduce((acc, item) => acc + parseFloat(item.price) * item.amount, 0).toFixed(2)
      }, [cart])
      // quantity
      const quantity = useMemo(() => {
            return cart.reduce((acc, item) => acc + item.amount, 0)
      }, [cart])
      // addToCart
      const addToCart = (products) => {
            setCart((prev) => {
                  toast.success('Added Cart')
                  const exist = cart.find((item) => item.id === products.id)
                  if (exist) {
                        return prev.map((item) => item.id === products.id ? { ...item, amount: item.amount + 1 } : item)
                  }
                  return [...prev, { ...products, amount: 1 }]
            })
      }
      // removeFormCart
      const removeFormCart = (id) => {
            setCart((prev) => prev.filter((item) => item.id !== id))
            toast.success('Removed cart')
      }
      // clearCart
      const clearCart = () => {
            setCart([])
            toast.success('Cleared cart')
      }
      // increaseQuantity
      const increaseQuantity = (id) => {
            setCart((prev) => prev.map((item) => item.id === id ? { ...item, amount: item.amount + 1 } : item))
      }
      // decreaseQuantity
      const decreaseQuantity = (id) => {
            const cartItem = cart.find((item) => {
                  return item.id === id
            })
            if (cartItem) {
                  const newItems = cart.map((item) => {
                        if (item.id === id) {
                              return { ...item, amount: item.amount - 1 }
                        } else {
                              return item
                        }
                  })
                  setCart(newItems)
            }
            else {
                  if (cartItem.amount < 2) {
                        removeFormCart()
                  }
            }
      }
      // search
      const [search, setSearch] = useState('')
      const filterSearch = products.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
      // likeCart
      const [likeCart, setLikeCart] = useState([])
      // likeQuantity
      const likeQuantity = useMemo(() => {
            return likeCart.length
      }, [likeCart])
      // addToLike
      const addToLike = (product) => {
            const oldLike = likeCart.find((item) => item.id === product.id)
            if (oldLike) {
                  toast.success('Removed to like💔')
            } else {
                  toast.success('Added to like❤️')
            }
            setLikeCart((prev) => {
                  const newLike = prev.find((item) => item.id === product.id)
                  if(newLike){
                        return prev.filter((item) => item.id !== product.id)
                  }
                  return [...prev, product]
            })
      }
      // removeLike
      const removeLike = (id) => {
            setLikeCart((prev) => prev.filter((item) => item.id !== id))
      }
      return (
            <ShopContext.Provider value={{
                  products, setProducts,
                  cart, setCart,
                  total,
                  quantity,
                  addToCart,
                  removeFormCart,
                  clearCart,
                  increaseQuantity,
                  decreaseQuantity,
                  search, setSearch, filterSearch,
                  likeCart, setLikeCart,
                  likeQuantity,
                  addToLike,
                  removeLike,
            }}>
                  {children}
            </ShopContext.Provider>
      )
}