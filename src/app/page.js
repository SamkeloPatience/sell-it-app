import Image from 'next/image'
import styles from './page.module.css'
import styles2 from './globals.css';
import Navbar from '../../Components/Navbar';


export default function Home() {
  return (
    <main className={`${styles.parent} ${styles.corner}`}>
      <h1>Home Page</h1>
      <h5>Hello world</h5>
      <a href='/blog'>Go to blog page</a><br/>
      <a href='/Subjects'>Go to Subjects page</a><br/>
      <a href='https://Google.com'>Google</a>
    </main>
  );
}
