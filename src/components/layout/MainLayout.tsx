import {useState} from 'react';
import {
  Avatar,
  Button,
  Drawer,
  Dropdown,
  Grid,
  Layout,
  Menu,
  Typography,
  type MenuProps,
} from 'antd';
import {
  DashboardOutlined,
  FileTextOutlined,
  LogoutOutlined,
  MenuOutlined,
  MoonOutlined,
  SettingOutlined,
  SunOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {useAppTheme} from '../../theme/AppThemeContext';
import {Outlet, useNavigate} from 'react-router-dom';

const {Header, Content, Footer} = Layout;
const {Text} = Typography;
const {useBreakpoint} = Grid;

const menuItems: MenuProps['items'] = [
  {
    key: 'dashboard',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: 'reports',
    icon: <FileTextOutlined />,
    label: 'Reports',
  },
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: 'Settings',
  },
];

export default function MainLayout() {
  const screens = useBreakpoint();
  const isDesktop = Boolean(screens.md);
  const navigate = useNavigate();

  const {isDark, toggleTheme} = useAppTheme();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState('dashboard');

  const handleMenuClick: MenuProps['onClick'] = ({key}) => {
    setSelectedKey(key);
    setDrawerOpen(false);

    console.log(key);
    navigate(`/${key}`);
  };

  const avatarMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
    },
    {
      key: 'account-settings',
      icon: <SettingOutlined />,
      label: 'Account settings',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      danger: true,
    },
  ];

  return (
    <Layout className="min-h-screen!">
      <Header className="flex items-center gap-4 border-b border-(--ant-color-border)">
        <div className="flex shrink-0 items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-(--ant-color-primary)" />
          <Text strong className="m-0! text-lg!">
            Your App
          </Text>
        </div>

        {isDesktop && (
          <Menu
            mode="horizontal"
            selectedKeys={[selectedKey]}
            items={menuItems}
            onClick={handleMenuClick}
            className="min-w-0 flex-1 justify-center border-none bg-transparent"
          />
        )}

        <div className="ml-auto flex items-center gap-2">
          <Button
            type="text"
            shape="circle"
            icon={isDark ? <SunOutlined /> : <MoonOutlined />}
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex items-center justify-center"
          />

          <Dropdown
            menu={{items: avatarMenuItems}}
            trigger={['click']}
            placement="bottomRight"
          >
            <button
              type="button"
              className="flex cursor-pointer items-center gap-2 rounded-full border-0 bg-transparent p-0"
            >
              <Avatar icon={<UserOutlined />} />

              {isDesktop && (
                <span className="text-sm font-medium text-(--ant-color-text)">
                  John Doe
                </span>
              )}
            </button>
          </Dropdown>
        </div>
        {!isDesktop && (
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="flex items-center justify-center"
          />
        )}
      </Header>

      <Drawer
        title="Menu"
        placement="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        size={280}
      >
        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={handleMenuClick}
          className="border-none"
        />
      </Drawer>

      <Content className="flex-1 p-4 md:p-6 h-full">
        <main className="mx-auto w-full max-w-7xl">
          <Outlet />
        </main>
      </Content>

      <Footer className="border-t border-(--ant-color-border) px-6 py-4 text-center text-sm">
        © {new Date().getFullYear()} Your App. All rights reserved.
      </Footer>
    </Layout>
  );
}
