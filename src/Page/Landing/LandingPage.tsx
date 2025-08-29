import { useState } from 'react';
import { Avatar, Button, Menu } from '@mantine/core';
import { Menu as MenuIcon } from 'lucide-react';
import UserSubscriptionPlan from 'Page/User/UserPlan/UserSubscriptionPlan';
import { appStore } from 'Lib/appStore';
import { useNavigate } from 'react-router-dom';
import routes from 'Lib/Routes/Routes';
import { IoPersonSharp } from 'react-icons/io5';
import { TbLogout } from 'react-icons/tb';

export default function LandingPage() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentUser = appStore.get().currentUser;

  return (
    <div className='flex flex-col min-h-screen font-sans bg-gray-50 text-gray-900'>
      {/* Navbar */}
      <nav className='bg-white shadow-md p-4 sticky top-0 z-10'>
        <div className='container mx-auto flex justify-between items-center'>
          <h1 className='text-2xl font-bold text-blue-900'>NestStarter</h1>

          {/* Desktop Menu */}
          <div className='hidden md:flex justify-center items-center gap-12'>
            <ul className='flex space-x-6 font-medium'>
              <li>
                <a
                  href='#home'
                  className='hover:text-blue-600 text-blue-900 transition'>
                  Home
                </a>
              </li>
              <li>
                <a
                  href='#plans'
                  className='hover:text-blue-600 text-blue-900 transition'>
                  Plans
                </a>
              </li>
            </ul>

            {!currentUser ? (
              <Button onClick={() => navigate(routes.login.path)}>Login</Button>
            ) : (
              <Menu>
                <Menu.Target>
                  <Avatar
                    alt='User Avatar'
                    color='indigo'
                    className='cursor-pointer'
                  />
                </Menu.Target>
                <Menu.Dropdown style={{ width: '150px' }}>
                  <Menu.Item
                    leftSection={<IoPersonSharp />}
                    onClick={() => navigate(routes.dashboard.me.path)}>
                    Profile
                  </Menu.Item>
                  <Menu.Item
                    leftSection={<TbLogout />}
                    color='red'
                    onClick={() => {
                      navigate(routes.logout.path);
                    }}>
                    Logout
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className='md:hidden'
            onClick={() => setMenuOpen(!menuOpen)}>
            <MenuIcon size={24} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className='md:hidden absolute top-16 left-0 w-full bg-white shadow-md p-4 flex flex-col items-center space-y-4'>
            <a
              href='#home'
              className='text-sm font-medium hover:text-gray-500 transition'>
              Home
            </a>
            <a
              href='#plans'
              className='text-sm font-medium hover:text-gray-500 transition'>
              Plans
            </a>
            {!currentUser ? (
              <Button onClick={() => navigate(routes.login.path)}>Login</Button>
            ) : (
              <>
                <a
                  href={routes.dashboard.me.path}
                  className='text-sm font-medium hover:text-gray-500 transition'>
                  Profile
                </a>
                <a
                  href={routes.logout.path}
                  className='text-sm font-medium hover:text-gray-500 transition'>
                  Logout
                </a>
              </>
            )}
          </div>
        )}
      </nav>

      {/* Hero Sections */}
      <section
        id='home'
        className='h-screen flex items-center justify-center p-6 text-center relative overflow-hidden'>
        <div className='max-w-3xl'>
          <h2 className='text-4xl font-bold text-blue-700 m-0'>Discover Simplicity & Elegance</h2>
          <p className='text-gray-500 text-sm mb-8 mt-1'>
            A seamless experience crafted for those who appreciate minimalism with a modern touch.
          </p>
          <a
            href='#plans'
            className='bg-blue-900 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 transform hover:scale-105 transition'>
            Get Started
          </a>
        </div>
      </section>

      <section id='plans'>
        <UserSubscriptionPlan />
      </section>

      {/* Footer */}
      <footer className='bg-white text-center p-4 mt-auto shadow-lg sticky bottom-0 z-10'>
        <p className='text-xs font-medium'>
          &copy; {new Date().getFullYear()} NestStarter. Designed for those who think different.
        </p>
      </footer>
    </div>
  );
}
