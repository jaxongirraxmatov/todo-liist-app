export let todos = [
    {
        title: "Todo 1",
        id: 1,
        description: "Todo description 1"
    },
    {
        title: "Todo 2",
        id: 2,
        description: "Todo description 2"
    },
    {
        title: "Todo 3",
        id: 3,
        description: "Todo description 3"
    }
]

export function changetodos(value) {
    todos = value;
}