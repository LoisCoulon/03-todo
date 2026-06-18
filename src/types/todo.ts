export interface Todo{
    id:number;
    content: string;
    isDone: boolean;
    priority: "low" | "medium" | "high";
}