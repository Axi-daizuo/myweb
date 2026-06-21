import { defineStore } from "pinia";

export const useMyStore = defineStore('myStore',{
    //存放状态的属性，一般就是我们所说的电量
    state:()=>({
        cart: JSON.parse(localStorage.getItem('cart') || '[]'),
        orders: JSON.parse(localStorage.getItem('orders') || '[]')
    }),
    actions:{
        addToCart(product, quantity = 1) {
            let item = this.cart.find(v => v.id === product.id)
            if (item) {
                item.quantity += quantity
            } else {
                this.cart.push({ ...product, quantity })
            }
            localStorage.setItem('cart', JSON.stringify(this.cart))
        },
        removeFromCart(id) {
            this.cart = this.cart.filter(v => v.id !== id)
            localStorage.setItem('cart', JSON.stringify(this.cart))
        },
        updateCartQuantity(id, quantity) {
            let item = this.cart.find(v => v.id === id)
            if (item) {
                item.quantity = quantity
            }
            localStorage.setItem('cart', JSON.stringify(this.cart))
        },
        addOrder(order) {
            this.orders.push(order)
            localStorage.setItem('orders', JSON.stringify(this.orders))
        }
    }
})