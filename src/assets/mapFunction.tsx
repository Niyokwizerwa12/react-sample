// const fruitsl = ["mango", "apple", "banana", "orange", "grape"];

// export default function MapFunction() {
//   return (
//     <div>
//       {fruitsl.map((fruit, x) => (
//         <p key={x}>{fruit}</p>
//       ))}
//     </div>
//   );
// }

const users = ["mugisha", "bienven", "jean", "kamis", "olnella"];

export default function BigUser() {
  return (
    <div>
      {users.map((user, i) => (
        <p key={i}>{user}</p>
      ))}
    </div>
  );
}
