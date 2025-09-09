"use client"

import { Dialog } from "@headlessui/react"
import { useStore } from "./StoreProvider"

export default function CartDrawer({ open, setOpen }) {
  const { cart, setQty, removeFromCart } = useStore()
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0)

  return (
    <Dialog open={open} onClose={()=>setOpen(false)} className="relative z-50">
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
      <div className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-white shadow-soft p-6 overflow-y-auto">
        <div className="flex items-center justify-between">
          <Dialog.Title className="text-lg font-semibold">Your Cart</Dialog.Title>
          <button onClick={()=>setOpen(false)} className="text-sm underline">Close</button>
        </div>

        <div className="mt-4 space-y-4">
          {cart.length === 0 && <div className="text-brand-600">Your cart is empty.</div>}
          {cart.map(item => (
            <div key={item.id} className="flex items-center justify-between gap-3 border rounded-xl p-3">
              <div className="min-w-0">
                <div className="truncate font-medium">{item.name}</div>
                <div className="text-sm text-brand-600">${item.price}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={()=>setQty(item.id, Math.max(1, item.qty-1))} className="px-2 py-1 border rounded-lg">–</button>
                <span className="w-6 text-center">{item.qty}</span>
                <button onClick={()=>setQty(item.id, item.qty+1)} className="px-2 py-1 border rounded-lg">+</button>
              </div>
              <button onClick={()=>removeFromCart(item.id)} className="text-sm underline">Remove</button>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t pt-4 flex items-center justify-between">
          <div className="font-semibold">Total</div>
          <div className="font-semibold">${total.toFixed(2)}</div>
        </div>
        <button className="mt-4 w-full bg-brand-900 text-white rounded-xl py-3">Checkout</button>
      </div>
    </Dialog>
  )
}
