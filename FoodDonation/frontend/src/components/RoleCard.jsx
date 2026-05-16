import { Paper, Text, ThemeIcon, Button, Stack, Box } from '@mantine/core';

const RoleCard = ({ title, description, icon: Icon, color, onSelect, loading }) => {
  return (
    <Paper
      withBorder
      p="xl"
      radius="lg"
      style={{
        cursor: 'pointer',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        textAlign: 'center',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <Stack align="center" gap="md">
        <ThemeIcon size={64} radius="xl" color={color} variant="light">
          <Icon size={32} />
        </ThemeIcon>
        <Box>
          <Text fw={800} size="xl" mb={4}>
            {title}
          </Text>
          <Text c="dimmed" size="sm">
            {description}
          </Text>
        </Box>
        <Button
          color={color}
          size="md"
          radius="xl"
          fullWidth
          loading={loading}
          onClick={onSelect}
        >
          I'm a {title}
        </Button>
      </Stack>
    </Paper>
  );
};

export default RoleCard;
