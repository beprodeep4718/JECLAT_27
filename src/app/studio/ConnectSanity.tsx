import styles from "./ConnectSanity.module.css";

/** Shown at /studio until a Sanity project is connected. The steps are the same as in the README. */
export function ConnectSanity() {
  return (
    <main className={styles.page}>
      <h1>The admin isn&rsquo;t connected yet</h1>
      <p>The website works without it. To edit content here, connect a free Sanity project. Run these in the project folder:</p>
      <ol>
        <li>
          Sign in or make an account: <code>npx sanity login</code>
        </li>
        <li>
          Make the project: <code>npx sanity projects create &quot;JECLAT&quot; --dataset production --dataset-visibility public</code>
        </li>
        <li>
          Put the project ID it prints in a file called <code>.env.local</code>: <code>NEXT_PUBLIC_SANITY_PROJECT_ID=your-id</code>
        </li>
        <li>
          Let this address sign in: <code>npx sanity cors add http://localhost:3000 --credentials</code>
        </li>
        <li>
          Copy today&rsquo;s content and photos over: <code>npm run cms:import</code>
        </li>
        <li>Restart the site and open this page again.</li>
      </ol>
    </main>
  );
}
