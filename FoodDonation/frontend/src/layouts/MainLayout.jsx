import { Outlet } from 'react-router-dom';
import { Box } from '@mantine/core';

const MainLayout = () => {
  return (
    <Box>
      <Outlet />
    </Box>
  );
};

export default MainLayout;
