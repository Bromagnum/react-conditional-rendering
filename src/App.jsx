import "./App.css";
import Greeting from "./assets/components/Greeting";
import UserStatus from "./assets/components/UserStatus";
import Weather from "./assets/components/Weather";

// const ValidPassword = () => <h1>Valid Password</h1>;
// const InValidPassword = () => <h1>Invalid Password</h1>;

// const Password = (isValid) => {
//   // if (isValid === true) {
//   //   return <ValidPassword />;
//   // }

//   // return <InValidPassword />;

//   return isValid ? <ValidPassword /> : <InValidPassword />;
// };

// const Cart = () => {
//   const items = ["Wireless Earbuds", "Power Bank", "new SSD", "Hoddie"];
//   return (
//     <div>
//       <h1>Cart </h1>
//       {items.length > 0 && <h2>You have {items.length} items in your Cart</h2>}
//       <ul>
//         <h4>Products</h4>
//         {items.map((item) => (
//           <li key={item}>{item}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

function App() {
  return (
    <section>
      <Weather temp={26} />
      <UserStatus loggedIn={true} isAdmin={false}/>
      <Greeting timeOFDay={""} />
      {/* <Password isValid={false} />
      <Cart /> */}
    </section>
  );
}

export default App;
