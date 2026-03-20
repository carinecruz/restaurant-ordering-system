import { AddOnItem } from "./store/orderSlice"

export const quickLinks = [
    {name: 'Menu', path: '/'},
    {name: 'Cart', path: '/cart'},
]

export const addOnOptions: Array<AddOnItem> = [
    {id: '1', name: 'No Add-ons', price: 0},
    {id: '2', name: 'Extra Cheese', price: 20},
    {id: '3', name: 'Bacon', price: 30}]