import { createContext, useContext, useState } from "react";
import {toast} from "react-toastify"

const CartContext = createContext(null);

export const CartProvider = ({children}) =>{

    const [cartItem,setCartItem] = useState([])
    const addToCart = ({product}) =>{
        const itemInCart = cartItem.find((item) => item.id === product.id) 
        if(itemInCart){
            // increase quantity if already in cart

            const updatedCart = cartItem.map((item)=>{
                return(
                item.id===product.id ? {...item, quantity:item.quantity+1}: item
                )
            })
            setCartItem(updatedCart)
            toast.success("Product quantity increased")
        }else{
            // add new items with quantity 1
              setCartItem([...cartItem,{...product,quantity:1}])
              toast.success("Product is added to Cart!")
        }
       
        console.log(cartItem)

    }
    
    // const updateQuantity = (cartItem,productId,action)=>{
    //     cartItem.map(item=>{
    //         if(item.id === productId){
    //             let newUnit = item.quantity;
    //             if(action === "increase"){
    //                 newUnit = newUnit +1
    //             }else if (action === "decrease"){
    //                 newUnit = newUnit -1
    //             }
    //             return newUnit > 0 ? {...item, quantity:newUnit} : null
    //         }
    //         return item;
    //     }).filter(item => item != null)
    // }





const updateQuantity = (cartItem, productId, action) => {
  setCartItem(
    cartItem
      .map((item) => {
        if (item.id === productId) {
          let newUnit = item.quantity;
          if (action === "increase") {
            newUnit = newUnit + 1;
            toast.success("Quantity is increased!")
          } else if (action === "decrease") {
            newUnit = newUnit - 1;
          }
          return newUnit > 0 ? { ...item, quantity: newUnit } : null;
        }
        return item;
      })
      .filter((item) => item != null)
  );
};


// const updateQuantity = (cartItem, productId, action) => {
//   const updatedItems = cartItem
//     .map((item) => {
//       if (item.id === productId) {
//         let newQty = item.quantity;
//         if (action === "increase") newQty += 1 ;
    
//         else if (action === "decrease") newQty -= 1;

//         return newQty > 0 ? { ...item, quantity: newQty } : null;
//       }
//       return item;
//     })
//     .filter((item) => item !== null);

//   setCartItem(updatedItems); 
// };



const deleteItem = (productId) =>{
    setCartItem(cartItem.filter(item => item.id !== productId))
    toast.success("Product is deleted from Cart")
}






    return <CartContext.Provider value={{cartItem,setCartItem,addToCart,updateQuantity,deleteItem }}>
            
            {children}

    </CartContext.Provider>

}


export const useCart = () => useContext(CartContext)