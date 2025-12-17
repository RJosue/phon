import { HttpService } from '@repo/core';
import styles from '../page.module.css';

type RedirectProps = {
  searchParams: {
    code?: string;
  };
};

export default async function Redirect({ searchParams }: RedirectProps) {
  const { code } = await searchParams;

  const httpService = new HttpService(process.env['APOLLO_BASE_URL'] as string);

  const token = await httpService.get(`/google-auth/redirect?code=${code}`);

  console.log(token);

  return (
    <div className={styles.page}>
      <main className={styles.main}>Get started by editing</main>
    </div>
  );
}
