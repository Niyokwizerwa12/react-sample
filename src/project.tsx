const user = {
  name: "Bienvenu",
  age: 30,
  email: "mugishajeanbienenu44gmail.com",
  imageurl: "images/bienvenu.jpg",
  imageSize: 90,
};

export default function Project() {
  return (
    <div>
      <h2>{user.name}</h2>
      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <img
        src={user.imageurl}
        alt={user.name}
        width={user.imageSize}
        height={user.imageSize}
      />
    </div>
  );
}
