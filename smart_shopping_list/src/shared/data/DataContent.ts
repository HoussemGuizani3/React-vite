interface InitialItems {
    id: number;
    name: string;
    category: string;
    bought: boolean;
}

interface DataContentItem {
    initialItems : InitialItems[];
    categories: string[];
   
}

export const DataContent: DataContentItem =  {
    initialItems : [
        { id: 1, name: 'Milk', category: 'Dairy', bought: false },
        { id: 2, name: 'Bread', category: 'Bakery', bought: true },
        { id: 3, name: 'Apples', category: 'Fruit', bought: false },
        { id: 4, name: 'Cheese', category: 'Dairy', bought: true },
        { id: 5, name: 'Pasta', category: 'Pantry', bought: false },
    ],
    categories : ['Dairy', 'Bakery', 'Fruit', 'Pantry']
}