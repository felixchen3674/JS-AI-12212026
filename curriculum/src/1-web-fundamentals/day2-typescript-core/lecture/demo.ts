function addTax(price: number, tax: number) {
  return price + tax;
}

// const price = addTax(100, "8")
// console.log(price)

// basic JS concepts
// const / let
// for loop
// function

// string
// number
// boolean
const str1: string = "hello world";
const str2 = `hello world`; //backtick symbol
const num1: number = 123;
let num2 = 123.45;
const bool1 = true;
const bool2 = false;

// array
const scores = [90, 95, 80];
function getTotal(scores: number[]): number {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total;
}

// console.log(getTotal(scores));
const pricesStr: string[] = ["$14.05", "¥512.50"];
// pricesStr.push(123);

// object

type Grade = "A" | "B" | "C" | "D" | "F";
interface Student {
  id: number;
  name: string;
  scores: number[];
  grade: Grade;
  email?: string;
  favoriteNumber?: number | null;
  address?: {
    street: string;
    zip: string;
    city: string;
    country: string;
  };
}

const student1: Student = {
  id: 1,
  name: "John",
  scores: [90, 95, 80],
  grade: "A",
  email: "john@email.com",
  favoriteNumber: 10,
};

const student2: Student = {
  id: 2,
  name: "Joe",
  scores: [12, 95, 80],
  grade: "B",
  email: "joe@email.com",
  favoriteNumber: null,
};

// function

let error: string | null | undefined = null;
error = "Something went wrong";
error = null;
error = undefined;

function getFirstItem<T>(items: T[]): T {
  return items[0];
}

getFirstItem<number>([1, 123, 1412412]);
getFirstItem<string>(["124", "124", "Qwdqwdqw"]);

const students: Student[] = [
  student1,
  student2,
  {
    id: 3,
    grade: "C",
    name: "Joack",
    scores: [],
  },
];
getFirstItem<Student>(students);

type Person = {
  id: number;
  name: string;
  scores: number[];
};

interface Employee {
  id: number;
  name: string;
  age: number;
  department: string;
}

const employees: Employee[] = [
  { id: 1, name: "Alice", age: 28, department: "Engineering" },
  { id: 2, name: "Bob", age: 34, department: "Marketing" },
  { id: 3, name: "Carol", age: 31, department: "Finance" },
];

const thePerson = employees.find(e=>e.department==="Engineering")!;


