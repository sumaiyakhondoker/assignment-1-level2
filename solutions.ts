// --- problem -1 ----

function filterEvenNumbers(value: number[]): number[]{
    const evenValues : number[]  = []
    value.map((v)=>{
       if(v % 2 === 0){
        evenValues.push(v)
       }
    })
    return evenValues;
}

filterEvenNumbers([1, 2, 3, 4, 5, 6])

// ---- problem-2 ----
function reverseString(input: string){
    const result = input.split('').reverse().join('')
    return result
    
    
}

reverseString("typescript")

// ---- problem -3 ----
type StringOrNumber = string | number
function checkType(value: StringOrNumber):string{
    if(typeof value === 'string'){
        return "String"
    }
    else{
        return "Number"
    }
}

checkType("Hello")
checkType(42)



//  ---- problem-4 ----
interface IUser {
    id:number;
    name: string;
    age: number;

}
function getProperty <T extends IUser, K extends keyof T>(param:T, key:K){
return param[key];

}

const user = {id:1, name: "John Doe", age: 21}
getProperty (user, "name")


// ---- problem-5 ----
interface Book {
    title: string;
    author: string;
    publishedYear: number
}

interface TypeOfReturn {
    title: string;
    author: string;
    publishedYear: number;
    isRead: boolean
}

function toggleReadStatus(book: Book): TypeOfReturn {
    return {
        ...book,
         isRead : true,

    }

}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 }
toggleReadStatus(myBook)


// ---- problem-6 ----
class Person{
    name: string;
    age: number;
   
}

class Student  extends Person{
    grade: string;
    constructor(name: string, age: number, grade: string){
        super()
        this.name = name
        this.age = age
        this.grade = grade
        
    }

    getDetails(){
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}

const student = new Student("Alice", 20, "A")
student.getDetails();

//  ---- problem-7 ----
function getIntersection(param1: number[], param2: number[]){
    const result = param1.filter((number)=>{
        return param2.includes(number)
        
    })

    return result;
}

getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7])


