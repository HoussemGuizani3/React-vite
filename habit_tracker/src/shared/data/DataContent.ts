interface InitialHabits {
    id: number;
    name: string;
    days: boolean[];
}

interface DataContentItem {
    initialHabits: InitialHabits[];
    DAYS: string[];

}

export const DataContent: DataContentItem = {
   
    initialHabits: [
        { id: 1, name: 'Drink water', days: [true, true, true, true, true, true, true] },
        { id: 2, name: 'Read 20 pages', days: [true, true, false, true, false, false, false] },
        { id: 3, name: 'Workout', days: [false, true, false, true, false, false, false] },
        { id: 4, name: 'Learn React', days: [true, false, true, true, false, false, false] },
    ],
    DAYS: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    
}

