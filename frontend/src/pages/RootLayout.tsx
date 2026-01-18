import { Outlet } from 'react-router';

export default function RootLayout() {
  return (
    <div className="flex p-2 w-full h-screen">
      <Outlet />
    </div>
  );
}
