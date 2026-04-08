import promptSync from "prompt-sync";
const prompt = promptSync();


function readStudents() {
    const students = [];
    for (let i = 0; i < 3; i++) {
        const name = prompt("Name: ");
        const gender = prompt("Gender: ");
        const age = Math.floor(Math.random() * (35 - 17 + 1) + 17);
        const grade = Math.floor(Math.random() * (100 - 0 + 1) + 0);
        const student = {
            name: name,
            gender: gender,
            age: age,
            grade: grade
        };
        students.push(student);
    }
    return students;
}

const students = readStudents();

console.log("\nStudents:");
console.log(students);



function youngestStudent(students) {
    return students.reduce((youngest, student) => {
        if (student.age < youngest.age) {
            return student;
        }
        return youngest;
    });
}


function oldeastStudent(students) {
    return students.reduce((oldest, student) => {
        if (student.age > oldest.age) {
            return student;
        }
        return oldest;

    });
}


function averagestudentage(students) {
    return Math.floor(students.reduce((sum, student) => sum + student.age, 0) / students.length);
}


function medianstudentage(students) {
    students.sort((a, b) => a.age - b.age).reduce((median, student) => {
        if (students.length % 2 === 0) {
            return (students[students.length / 2 - 1] + students[students.length / 2]) / 2;
        } else {
            return students[Math.floor(students.length / 2)];
        }
    });

}

function averagegrade(students) {
    return Math.floor(students.reduce((sum, student) => sum + student.grade, 0) / students.length);
}

