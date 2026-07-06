// Create store and slices
import { configureStore, createSlice } from "@reduxjs/toolkit";

const cart = createSlice(
    {
        name: 'cartSlice',
        initialState: {
            items:[]
        },
        reducers: {
                addItems: (state, action) => {
                console.log("Reducer fired");
                console.log(action.payload);
                const element = state.items.find(
                    item => item.id === action.payload.id
                );

                if (element) {
                    element.quantity++;
                } else {
                    state.items.push({
                        ...action.payload,
                        quantity: 1
                    });
                }
                 console.log("After:", state.items);
                 console.log("Reducer items:", JSON.parse(JSON.stringify(state.items)));

            },
            incrementItems: (state,action)=>{
                const element = state.items.find(item => item.id === action.payload.id);
                element.quantity += 1;
            },
           decrementItems: (state, action) => {
            const element = state.items.find(
                item => item.id === action.payload.id
            );

            if (!element) return;

            if (element.quantity > 1) {
                element.quantity--;
            } else {
                state.items = state.items.filter(
                    item => item.id !== action.payload.id
                );
            }
            }
                }

            }
            )

export const { addItems , incrementItems , decrementItems } = cart.actions;
export default cart.reducer;
