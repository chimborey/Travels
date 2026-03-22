import { useState } from "react"
import { MdKeyboardArrowDown } from "react-icons/md";
import { MdKeyboardArrowUp } from "react-icons/md";
export default  function FaqUs(){
      const faqData = [
            {
                  id:1,
                  question: 'this is 1st question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident doloremque repudiandae maxime? Ipsam libero facilis reiciendis ratione, soluta placeat. Et impedit consequatur placeat consequuntur corrupti aut nesciunt quo obcaecati, iusto unde ad mollitia eaque modi provident necessitatibus odio recusandae?',
            },
            {
                  id:2,
                  question: 'this is 2nd question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident doloremque repudiandae maxime? Ipsam libero facilis reiciendis ratione, soluta placeat. Et impedit consequatur placeat consequuntur corrupti aut nesciunt quo obcaecati, iusto unde ad mollitia eaque modi provident necessitatibus odio recusandae?',
            },
            {
                  id:3,
                  question: 'this is 3rd question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident doloremque repudiandae maxime? Ipsam libero facilis reiciendis ratione, soluta placeat. Et impedit consequatur placeat consequuntur corrupti aut nesciunt quo obcaecati, iusto unde ad mollitia eaque modi provident necessitatibus odio recusandae?',
            },

            {
                  id:4,
                  question: 'this is 4th question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident doloremque repudiandae maxime? Ipsam libero facilis reiciendis ratione, soluta placeat. Et impedit consequatur placeat consequuntur corrupti aut nesciunt quo obcaecati, iusto unde ad mollitia eaque modi provident necessitatibus odio recusandae?',
            },
            {
                  id:5,
                  question: 'this is 5th question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident doloremque repudiandae maxime? Ipsam libero facilis reiciendis ratione, soluta placeat. Et impedit consequatur placeat consequuntur corrupti aut nesciunt quo obcaecati, iusto unde ad mollitia eaque modi provident necessitatibus odio recusandae?',
            },
            {
                  id:6,
                  question: 'this is 6th question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident doloremque repudiandae maxime? Ipsam libero facilis reiciendis ratione, soluta placeat. Et impedit consequatur placeat consequuntur corrupti aut nesciunt quo obcaecati, iusto unde ad mollitia eaque modi provident necessitatibus odio recusandae?',
            },

            {
                  id:7,
                  question: 'this is 7th question',
                  answer: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident doloremque repudiandae maxime? Ipsam libero facilis reiciendis ratione, soluta placeat. Et impedit consequatur placeat consequuntur corrupti aut nesciunt quo obcaecati, iusto unde ad mollitia eaque modi provident necessitatibus odio recusandae?',
            },
      ]
      const [openIndex, setOpenIndex] = useState(false)
      const toggleOpen = (index) => {
            setOpenIndex(index === openIndex ? null : index)
      } 
      return(
            <section className="w-full overflow-hidden py-14">
                  <main className="mt-12 container">
                        <div className="space-y-3" data-aos='fade-up' data-aos-delay='600'>
                              {
                                    faqData.map((faq, index) => (
                                          <div key={index.id} className="w-full overflow-hidden relative bg-white py-2 px-2 rounded-lg shadow">
                                                <button onClick={() => toggleOpen(index)} className="text-md text-black capitalize font-bold">{faq.question}
                                                      <span className=" absolute top-2 right-3">
                                                            {
                                                                  openIndex === index ? 
                                                                  <MdKeyboardArrowDown size={18} className="text-black font-bold"/>
                                                                  :
                                                                  <MdKeyboardArrowUp size={18} className="text-black font-bold"/>
                                                            }
                                                      </span>
                                                </button>
                                                {index === openIndex && (<div className="text-sm text-gray-400">{faq.answer}</div>)}
                                          </div>
                                    ))
                              }
                        </div>
                  </main>
            </section>
      )
}