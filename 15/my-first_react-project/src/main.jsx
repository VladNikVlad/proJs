import {createRoot} from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Form } from './components/form/form';

// const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

// function Hello() {
//     let counter = 0;
//    return (
//     <>
//         <ul>
//             {days.map(day => (
//                 counter++,
//                 <li key={counter*25}>{day}</li>
//             ))}
//         </ul>
//     </>
//    )
// }
createRoot(document.getElementById('root')).render(
<BrowserRouter>
  <Form />
</BrowserRouter>

);