import { Paper, Text, Group, ThemeIcon, Box } from '@mantine/core';

const StatsCard = ({ title, value, icon: Icon, color = 'blue', description }) => {
  return (
    <Paper withBorder p="md" radius="md">
      <Group justify="space-between" align="flex-start">
        <Box>
          <Text size="xs" c="dimmed" tt="uppercase" fw={600} mb={4}>
            {title}
          </Text>
          <Text size="2rem" fw={800} lh={1}>
            {value}
          </Text>
          {description && (
            <Text size="xs" c="dimmed" mt={4}>
              {description}
            </Text>
          )}
        </Box>
        <ThemeIcon size={44} radius="md" color={color} variant="light">
          <Icon size={22} />
        </ThemeIcon>
      </Group>
    </Paper>
  );
};

export default StatsCard;
