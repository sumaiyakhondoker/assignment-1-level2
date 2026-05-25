# How do Pick and Omit utility types prevent code duplication while creating specialized "slices" of a master interface? Discuss how this keeps your code DRY (Don't Repeat Yourself).

## What is Pick and Omit?
'Pick' and 'Omit' is a typescript utility type. These utility types make our code clean, reusable. They prevent code duplication while creating 'custom types' from a master interface.

## How Pick Works:
Suppose, we have made an interface named 'IStudentInfo', there we have 'id', 'name', 'class', 'age','contactNo' property with their types.
After that, if we want to make another types with only the property 'id' or with only the 'name', and 'class' property we can use the 'Pick' utility type for picking up only those properties from the interface and it will make a new type which contains only picked properties. For that we have to write main interface name and property names inside the angle brackets(<>) like this: Pick<IStudentInfo, id> or  Pick<IStudentInfo, name |  class>. Here we reuse the master interface without any code duplication.
Example:
```ts
interface IStudentInfo {
    id:number;
    name: string;
    class: number;
    age: number;
    contactNo: string
}

```
**Making 'type' using 'Pick' utility type for picking a property from the master interface without manually creating new type:**
`type TId = Pick<IStudentInfo, 'id'> `
The use of that 'TId' type:
```ts
const studentId : TId = {
    id: 1
}
```

**Making 'type' using 'Pick' utility type for picking many properties from the master interface without manually creating new type:**
`type TStudentDetails = Pick<IStudentInfo, 'name' | 'class' | 'age'>`

The use of that 'TStudentDetails' type:
```ts
const studentDetails:TStudentDetails = {
  name: 'Sumaiya',
  class: 12,
  age: 18
}
```

## What will happen if we don't use 'Pick' utility type?
If we don't use the 'Pick' utility type, we have to write different types manually for different objects. That's why many duplications happen in our codebase.
Such as:
```ts
type TPersonalInfo = {
  id:number;
  name: string;
  age: number;
  contactNo: string
}
const studentPersonalInfo: TPersonalInfo = {
  id: 1,
  name: 'nabila',
  age: 21,
  contactNo: '0125645856'
}


type TNameAndAge = {
  name: string;
  age: number
}

const studentNameAndAge: TNameAndAge = {
  name: 'sabiha',
  age: 15
}

type TClass = {
  class: number
}

const studentClass: TClass = {class: 7}

```
In that way, we have to rewrite the same properties and their types for creating different objects types at different times. Instead of doing this if we use 'Pick' utility type we can easily create different types in different times from only one main interface or type. Thus the 'Pick' utility type makes our code reusable, clean and keeps our code DRY(Don't Repeat Yourself).

## How Omit works?
'Omit' is also a utility type in typescript. It removes the property which we don't  want to show in the object type. When we write the main interface name and property name inside the 'Omit' utility types angle brackets(<>) (like: Omit<mainInterfaceName, 'propertyName'>), it removes the property which name I have mentioned in the angle brackets(<>) and it will make a new type without that property. If we use 'Omit', we don't need to rewrite the same properties for creating new type removing one or many properties from the main type or interface.
Such as: we have created an objects interface named 'IUser' and there are 4 properties named: 'id', 'name', 'email', 'password'.
```ts
interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
}

```
Then we want to show the details of the user without 'password' because it's the private information of the user. Here we can use 'Omit', because by using 'Omit' we can create a new type without writing the same properties again in our codebase.
Such as:
`type DetailsForPublic = Omit<IUser, 'password'>`
Here in 'DetailsForPublic' type we will get only the id, name, and email property without password. Here we don't need to rewrite the same properties without password for creating new type because of using 'Omit' utility type.

we can also create a new type removing many properties from the main type or interface. Such as: 
**Using 'Omit' utility type for creating new type removing many properties from the main interface:**
`type UserName = Omit<IUser, 'id' | 'email' | 'password'>`
Here we will get only the 'name' property in 'UserName' type.

## If we don't use 'Omit' what we had to do?
If we want to do the same thing without using 'Omit' , we have to create a new type rewriting the same properties again without the property which we don't want to show.
Example: 
```ts
interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
}
type DetailsForPublic = {
  id: number;
  name: string;
  email: string;
}
```
Here we wanted to create a new type without the 'password' property. That's why, we have to write the same properties for creating 'DetailsForPublic' type without the 'password' property. 

If we write this kind of code in many places in our large-scale project, there will be many code duplications, which is not a good practice for a smart developer. That's why we have to use 'Omit' to prevent code duplication in our codebase.

From the above discussion it can be said that, if we want to prevent code duplication while creating specialized 'slices' of a master interface keeping our code DRY (Don't Repeat Yourself) the importance of 'Pick' and 'Omit' utility types are immense.
 