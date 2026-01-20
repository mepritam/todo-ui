import { useState, useEffect } from "react";
import { Card, Col, Row, Typography, Tag, Space, Layout, Pagination, Spin, Button } from "antd";
import { ClockCircleOutlined, CalendarOutlined, PlusOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import TaskModal from "./TaskModal";

const { Title, Text } = Typography;
const { Content } = Layout;

export interface Task {
  id: string; // Added ID for simpler handling
  taskName: string;
  description: string;
  taskStartDate: Date;
  taskEndDate: Date;
  taskStatus: "Pending" | "In-Progress" | "Completed";
  totalEffortHours: number;
  userId?: string;
}

// Mock Data
const initialTasks: Task[] = [
  {
    id: "1",
    taskName: "Design Database Schema",
    description: "Create ER diagram and define MongoDB schemas for User and Task collections.",
    taskStartDate: new Date("2023-10-25"),
    taskEndDate: new Date("2023-10-27"),
    taskStatus: "Completed",
    totalEffortHours: 5,
  },
  {
    id: "2",
    taskName: "Implement Authentication",
    description: "Setup JWT based auth using Passport.js or custom middleware.",
    taskStartDate: new Date("2023-10-28"),
    taskEndDate: new Date("2023-10-30"),
    taskStatus: "In-Progress",
    totalEffortHours: 12,
  },
  {
    id: "3",
    taskName: "Frontend Task List",
    description: "Create a beautiful responsive task list using React and Ant Design.",
    taskStartDate: new Date("2023-11-01"),
    taskEndDate: new Date("2023-11-05"),
    taskStatus: "Pending",
    totalEffortHours: 8,
  },
  {
    id: "4",
    taskName: "Unit Testing",
    description: "Write unit tests for the service layer using Jest.",
    taskStartDate: new Date("2023-11-06"),
    taskEndDate: new Date("2023-11-08"),
    taskStatus: "Pending",
    totalEffortHours: 6,
  },
];

const ViewList = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleCardClick = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  const handleSaveStatus = (taskId: string, newStatus: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) =>
        t.id === taskId ? { ...t, taskStatus: newStatus as any } : t
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'green';
      case 'In-Progress': return 'blue';
      default: return 'orange';
    }
  }

  const handlePageChange = (page: number, pageSize: number) => {
    console.log("Page changed to:", page, "Page size:", pageSize);
    // Logic to fetch next set of tasks would go here
  };

  if (loading) {
    return (
      <Layout style={{ minHeight: "100vh", background: "var(--primary-gradient)", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <Spin size="large" tip="Loading Tasks..." />
      </Layout>
    );
  }

  return (
    <Layout style={{ minHeight: "100vh", background: "var(--primary-gradient)" }}>
      <Content style={{ padding: '50px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          <Button
            type="primary"
            shape="circle"
            icon={<PlusOutlined />}
            size="large"
            onClick={() => navigate('/addTask')}
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              zIndex: 10
            }}
          />
          <Title level={2} style={{ color: '#fff', textAlign: 'center', marginBottom: '40px', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
            My Tasks
          </Title>

          <Row gutter={[24, 24]}>
            {tasks.map((task) => (
              <Col xs={24} sm={12} md={8} lg={6} key={task.id}>
                <Card
                  hoverable
                  onClick={() => handleCardClick(task)}
                  style={{
                    borderRadius: '12px',
                    background: 'var(--card-bg)',
                    backdropFilter: 'var(--card-backdrop)', // This might not work inside Card style prop directly if Ant writes inline styles, but let's try. Usually safer in CSS class.
                    boxShadow: 'var(--card-shadow)',
                    border: 'none',
                    height: '100%',
                    transition: 'transform 0.3s ease'
                  }}
                  bodyStyle={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}
                >
                  <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <Title level={4} style={{ margin: 0, fontSize: '1.1rem' }}>{task.taskName}</Title>
                    <Tag color={getStatusColor(task.taskStatus)}>{task.taskStatus}</Tag>
                  </div>

                  <Text type="secondary" ellipsis={{ tooltip: task.description }} style={{ marginBottom: 'auto', display: 'block' }}>
                    {task.description}
                  </Text>

                  <div style={{ marginTop: '20px', borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '16px' }}>
                    <Space direction="vertical" size="small" style={{ width: '100%' }}>
                      <Space>
                        <ClockCircleOutlined style={{ color: '#1890ff' }} />
                        <Text strong>{task.totalEffortHours}h</Text> Effort
                      </Space>
                      <Space>
                        <CalendarOutlined style={{ color: '#52c41a' }} />
                        <Text type="secondary" style={{ fontSize: '0.85rem' }}>
                          {task.taskStartDate.toLocaleDateString()} - {task.taskEndDate.toLocaleDateString()}
                        </Text>
                      </Space>
                    </Space>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center' }}>
            <Pagination
              defaultCurrent={1}
              total={50} // Dummy total count
              onChange={handlePageChange}
              // showSizeChanger
              style={{
                background: 'var(--card-bg)',
                padding: '10px 20px',
                borderRadius: '8px',
                boxShadow: 'var(--card-shadow)',
                backdropFilter: 'var(--card-backdrop)'
              }}
            />
          </div>

          <TaskModal
            open={isModalOpen}
            task={selectedTask}
            onClose={handleCloseModal}
            onSave={handleSaveStatus}
          />
        </div>
      </Content>
    </Layout>
  );
};

export default ViewList;
