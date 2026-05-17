import React from 'react'
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";

const App = () => {
  const users = [
    {
     img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
     intro: 'Prime customers, that have socess to bank credit and are satisfied with the current product.',
     number: '1',
     tag: 'Satisfied',
     color: 'blue'
    },
    {
     img: 'https://images.unsplash.com/photo-1582046989896-db5fc3a2d858?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
     intro: 'Prime customers, that have access to bank credit and are not satisfied with the current service',
     number: '2',
     tag: 'Underserved',
     color: 'gray'
    },
    {
     img: 'https://images.unsplash.com/photo-1470434767159-ac7bf1b43351?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
     intro: 'Customers from near-prime and sub-prime segments with no access to the bank credit',
     number: '3',
     tag: 'Underbanked',
     color: 'lightseagreen'
    },
    {
    img: 'https://images.unsplash.com/photo-1614883894481-80a443bb6f8b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: 'Wealth management clients looking for personalized investment strategies and portfolio growth.',
    number: '4',
    tag: 'Premium',
    color: 'orange'
},
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App