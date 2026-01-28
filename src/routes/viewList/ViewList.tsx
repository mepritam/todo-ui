import { useState, useEffect, useRef } from "react";
import { Card, Col, Row, Typography, Tag, Space, Layout, Pagination, Spin, Button, Select, notification } from "antd";
import { ClockCircleOutlined, CalendarOutlined, PlusOutlined, LogoutOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import moment from 'moment';
import TaskModal from "./TaskModal";
import { fetchTask, updateTaskStatus } from './ViewList.api';
import { useAppContext } from '../../services/contextConfig';

const { Title, Text } = Typography;
const { Content } = Layout;

export interface Task {
  _id: string; // Added ID for simpler handling
  taskName: string;
  description: string;
  taskStartDate: Date;
  taskEndDate: Date;
  taskStatus: "Pending" | "In-Progress" | "Completed";
  totalEffortHours: number;
  userId?: string;
}

const ViewList = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  // filter related states
  const [totalTask, setTotalTask] = useState<Number>(0);
  const [currentPage, setCurrentPage] = useState<Number>(1);
  const [pageSize, setPageSize] = useState<Number>(10);
  const [currentFilter, setFilter] = useState<String>('');
  // functional states
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const hasRunRef = useRef(false);
  const { setUser } = useAppContext();

  // fetch task api handler
  const fetchTasks = (page: Number, pageSize: Number, currentFilter: String = '') => {
    if (hasRunRef.current) return;
    hasRunRef.current = true;

    setLoading(true);
    fetchTask(page, pageSize, currentFilter)
      .then((data) => {
        setTasks(data?.tasks);
        setTotalTask(data?.totalTasks);
        setCurrentPage(data?.currentPage);
        setPageSize(data?.pageSize);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
        hasRunRef.current = false;
      });
  }

  // useEffect to handle initial API calls
  useEffect(() => {
    fetchTasks(currentPage, pageSize, currentFilter);
  }, [currentFilter, currentPage, pageSize]);

  // handle the card click
  const handleCardClick = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  // handle the modal close
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  const handleSaveStatus = (taskId: string, newStatus: string) => {
    console.log(taskId, newStatus);
    updateTaskStatus(taskId, newStatus)
      .then((data) => {
        notification.success({
          message: 'Task Status Updated',
          description: 'The task status has been updated successfully',
        });
        setTasks((prevTasks) =>
          prevTasks.map((t) =>
            t._id === taskId ? { ...t, taskStatus: newStatus as any } : t
          )
        );
      })
      .catch((err) => {
        console.error(err);
        notification.error({
          message: 'Task Status Update Failed',
          description: 'Failed to update task status',
        });
      });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'green';
      case 'In-Progress': return 'blue';
      default: return 'orange';
    }
  }

  const handlePageChange = (page: number, pageSize: number) => {
    setCurrentPage(page);
    setPageSize(pageSize);
    //fetchTasks(page, pageSize);
  };

  const onStatusFilterChange = (value: string) => {
    // Blank implementation as requested
    setFilter(value);
    setCurrentPage(1);
  };

  const handleLogout = () => {
    // Blank implementation as requested
    setUser(null);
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
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            zIndex: 10,
            display: 'flex',
            gap: '10px'
          }}>
            <Select
              placeholder="Filter by Status"
              style={{ width: 150 }}
              onChange={onStatusFilterChange}
              allowClear
              options={[
                { value: '', label: 'All' },
                { value: 'Pending', label: 'Pending' },
                { value: 'Completed', label: 'Completed' },
              ]}
              value={currentFilter}
            />
            <Button
              type="primary"
              shape="circle"
              icon={<PlusOutlined />}
              size="large"
              onClick={() => navigate('/addTask')}
            />
            <Button
              type="primary"
              shape="circle"
              danger
              icon={<LogoutOutlined />}
              size="large"
              onClick={handleLogout}
            />
          </div>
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
                          {moment(task?.taskStartDate).format('YYYY-MM-DD')} - {moment(task?.taskEndDate).format('YYYY-MM-DD')}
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
              total={totalTask as number}
              pageSize={pageSize as number}
              onChange={handlePageChange}
              showSizeChanger
              current={currentPage as number}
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
