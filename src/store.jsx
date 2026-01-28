import {createStore} from 'redux'

const ADD_TASK = 'task/add';
const DELETE_TASK = 'task/delete';


const initialState = {
    task: [],
    isLoading: false
}

// this is reducer fn, it takes 2 parameters ( initialState and action), it can not update the state directly so it uses spread operator, it must return an updated state
const taskReducer = (state = initialState, action) => {

// Add check to ensure state.task exists
if (!state.task) {
    state = { ...state, task: [] };
}


    switch (action.type) {
        case ADD_TASK:
            return {
                ...state,
                task: [...state.task, action.payload]
            }


        case DELETE_TASK:
            const updatedTask = state.task.filter((curTask, index) => {
                return index !== action.payload;
            })
            return {
                ...state,
                task: [ updatedTask]
            }

        default:
            return{
                state
                
            }
    }

}

const store = createStore(taskReducer);

console.log('Store:', store);
console.log('Initial State:', store.getState());
store.dispatch({ type: ADD_TASK, payload: 'hello world' });
console.log('Updated State:', store.getState());