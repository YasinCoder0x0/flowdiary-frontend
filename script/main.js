const menuBtn = document.querySelector(".menu-btn");
const mobileLinks = document.querySelector(".mobile-links");
const bars = document.querySelectorAll(".bar");
// console.log(bars);

menuBtn.addEventListener("click", function () {
  if (mobileLinks.style.visibility == "visible") {
    mobileLinks.style.opacity = 0;
    mobileLinks.style.top = "50px";
    mobileLinks.style.visibility = "hidden";
    bars[1].style.width = "30px";
    bars[2].style.width = "30px";
  } else {
    mobileLinks.style.opacity = 1;
    mobileLinks.style.top = "60px";
    mobileLinks.style.visibility = "visible";
    bars[1].style.width = "20px";
    bars[2].style.width = "25px";
  }
});

const fruits = [
  "Apple",
  "Banana",
  "Cherry",
  "Date",
  "Elderberry",
  ["Fig", "Grape"],
  "Honeydew",
];

// console.log(fruits[5][1]);

// fruits.forEach((fruit) => {
//   console.log(fruit);
// });

// let name = "John Doe";
// console.log(typeof name);

// let isTrue = true;
// console.log(typeof isTrue);

// let num = 42;
// console.log(typeof num);

// const arr = [1, 2, 3, 4, 5, "Hello", true];
// console.log(typeof arr);

// for (let i = 0; i < arr.length; i += 1) {
//     console.log(arr[i]);
// }

// for (let item of arr) {
//     console.log(item);
// }

// arr.forEach((item) => {
//     console.log(item);
// })

const person = {
  name: "Habib",
  age: 27,
  profession: "Web Developer",
  hobbies: ["Coding", "Traveling", "Reading"],
};

// console.log(person.age);

// console.log(person.hobbies[0]);
// console.log(person);

const students = [
  {
    name: "Alice",
    age: 22,
    major: "Computer Science",
  },
  {
    name: "Bob",
    age: 24,
    major: "Mathematics",
  },
  {
    name: "Charlie",
    age: 21,
    major: "Physics",
  },
  {
    name: "Shamsu",
    age: 30,
    major: "Agric",
  },
  {
    name: "Abubakar",
    age: 18,
    major: "Chemistry",
  },
];

const users = [
  {
    name: "Umar",
    img: "https://randomuser.me/api/portraits/men/1.jpg",
    email: "umar@example.com",
  },
  {
    name: "Shamsu",
    img: "https://randomuser.me/api/portraits/men/2.jpg",
    email: "shamsu@example.com",
  },
  {
    name: "Abubakar",
    img: "https://randomuser.me/api/portraits/men/3.jpg",
    email: "abubakar@example.com",
  },
  {
    name: "Habib",
    img: "https://randomuser.me/api/portraits/men/4.jpg",
    email: "habib@example.com",
  },
  {
    name: "Aliyu",
    img: "https://randomuser.me/api/portraits/men/5.jpg",
    email: "aliyu@example.com",
  },
];

// try {
//   users.forEach((user) => {
//     console.log(user);
//     const usersContainer = document.querySelector(".users");

//     const userCard = document.createElement("div");
//     userCard.classList.add("user-card");

//     const userImg = document.createElement("img");
//     userImg.classList.add("user-img");
//     userImg.src = user.img;
//     userImg.alt = `${user.name}'s profile picture`;
//     userCard.appendChild(userImg);

//     const userName = document.createElement("h3");
//     userName.textContent = user.name;
//     userCard.appendChild(userName);

//     const userEmail = document.createElement("p");
//     userEmail.textContent = user.email;
//     userCard.appendChild(userEmail);

//     usersContainer.appendChild(userCard);
//   });
// } catch (err) {
//   console.log("The error is:", err);
// }

console.log("This will run even if there's an error above.");

// students.forEach(student => {
//     console.log(student.age)
// })

// students.forEach((student) => {
//   console.log(
//     `My name is ${student.name} I'm ${student.age} I love ${student.major}`,
//   );
// });

// let name = "Umar"
// console.log("My name is", name);
// console.log(`My name is ${name}`);
// console.log(`My name is name`);

try {
  fetch("https://dummyjson.com/users")
    .then((res) => res.json())
    .then((data) => {
      const users = data.users;
      users.forEach((user) => {
        console.log(user);

        const usersContainer = document.querySelector(".users");

        const userCard = document.createElement("div");
        userCard.classList.add("user-card");

        const userImg = document.createElement("img");
        userImg.classList.add("user-img");
        userImg.src = user.image;
        userImg.alt = `${user.firstName} ${user.lastName}'s profile picture`;
        userCard.appendChild(userImg);

        const userFullName = document.createElement("h3");
        userFullName.textContent = `${user.firstName} ${user.lastName}`;
        userCard.appendChild(userFullName);

        // const userEmail = document.createElement("p");
        // userEmail.textContent = user.email;
        // userCard.appendChild(userEmail);

        const userName = document.createElement("p");
        userName.textContent = `@${user.username}`;
        userCard.appendChild(userName);

        usersContainer.appendChild(userCard);
      });
    });
} catch (error) {
  console.log("Error fetching users:", error);
}

// fetch('https://dummyjson.com/users').then(res => res.json()).then(console.log[0]);
