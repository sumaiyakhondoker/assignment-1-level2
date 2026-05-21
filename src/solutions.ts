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

filterEvenNumbers([4,5,6,7,8,9,12])

// const result = filterEvenNumbers([4,5,6,7,8,9,12])
// console.log('Output: ',result);


// ---- problem-2 ----
function reverseString(input: string){
    const result = input.split('').reverse().join('')
    return result
    
    
}

reverseString('software')

// const output = reverseString('software')
// console.log('Output: ', output);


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

checkType('Development')
checkType(852)

// const result1 = checkType('Development')
// const result2 = checkType(852)
// console.log('Result1:',result1,  'Result2:',result2);


//  ---- problem-4 ----
interface IUser {
    id:number;
    name: string;
    age: number;

}
function getProperty <T extends IUser, K extends keyof T>(param:T, key:K){
return param[key];

}

const user = {id:1, name: 'Sumaiya Khondoker', age: 21}
getProperty (user, 'name')

// const result = getProperty (user, 'name')
// console.log('Result:',result);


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

const bookInfo = {title: "Habluder Janya Programming" , author: "Jhankar Mahbub", publishedYear: 2016 }
toggleReadStatus(bookInfo)   

// const output = toggleReadStatus(bookInfo)   
// console.log('Output: ', output);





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

const student = new Student("Nabila", 20, "A")
student.getDetails();
// console.log(student.getDetails());



//  ---- problem-7 ----
function getIntersection(param1: number[], param2: number[]){
    const result = param1.filter((number)=>{
        return param2.includes(number)
        
    })

    return result;
}

getIntersection([11, 12, 13, 14, 15], [13, 14, 15, 16, 17])
// console.log('Output: ', getIntersection([11, 12, 13, 14, 15], [13, 14, 15, 16, 17]));
