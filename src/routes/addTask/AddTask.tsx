import React from 'react';
import { Layout, Typography, Form, Input, DatePicker, Select, InputNumber, Button, Card, Row, Col, Space } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from "react-router-dom";
import { ArrowLeftOutlined } from "@ant-design/icons";
import dayjs from 'dayjs';


const { Content } = Layout;
const { Title } = Typography;
const { Option } = Select;

// 1. Define Zod Schema
const addTaskSchema = z.object({
    taskName: z.string().min(1, "Task Name is required"),
    description: z.string().min(1, "Description is required"),
    startDate: z.date({
        required_error: "Start Date is required",
        invalid_type_error: "Start Date must be a date",
    }),
    endDate: z.date({
        required_error: "End Date is required",
        invalid_type_error: "End Date must be a date",
    }),
    status: z.enum(["Pending", "Completed"], {
        errorMap: () => ({ message: "Status is required" }),
    }),
    effort: z.number({
        required_error: "Effort is required",
        invalid_type_error: "Effort must be a number",
    }).min(0, "Effort must be positive"),
});

type AddTaskFormValues = z.infer<typeof addTaskSchema>;

const AddTask = () => {
    const navigate = useNavigate(); // Hook for navigation

    const { control, handleSubmit, formState: { errors } } = useForm<AddTaskFormValues>({
        resolver: zodResolver(addTaskSchema),
        defaultValues: {
            status: undefined, // Ensure placeholder shows
        }
    });

    const onSubmit = (data: AddTaskFormValues) => {
        console.log("Form Submitted:", data);
        // Here you would typically send data to your backend
        navigate('/tasks'); // Navigate back after submit (mimicking success)
    };

    return (
        <Layout style={{ minHeight: "100vh", background: "var(--primary-gradient)" }}>
            <Content style={{ padding: '50px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <Button
                        type="text"
                        icon={<ArrowLeftOutlined style={{ color: 'white', fontSize: '24px' }} />}
                        onClick={() => navigate('/tasks')}
                        style={{ marginBottom: '20px' }}
                    />
                    <Title level={2} style={{ color: '#fff', textAlign: 'center', marginBottom: '40px', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                        Add New Task
                    </Title>

                    <Card
                        style={{
                            borderRadius: '12px',
                            background: 'var(--card-bg)',
                            backdropFilter: 'var(--card-backdrop)',
                            boxShadow: 'var(--card-shadow)',
                            border: 'none',
                        }}
                        bodyStyle={{ padding: '40px' }}
                    >
                        <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
                            <Row gutter={24}>
                                <Col span={24}>
                                    <Form.Item
                                        label={<span style={{ color: 'var(--text-primary)' }}>Task Name</span>}
                                        validateStatus={errors.taskName ? 'error' : ''}
                                        help={errors.taskName?.message}
                                    >
                                        <Controller
                                            name="taskName"
                                            control={control}
                                            render={({ field }) => <Input {...field} placeholder="Enter task name" size="large" />}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={24}>
                                    <Form.Item
                                        label={<span style={{ color: 'var(--text-primary)' }}>Description</span>}
                                        validateStatus={errors.description ? 'error' : ''}
                                        help={errors.description?.message}
                                    >
                                        <Controller
                                            name="description"
                                            control={control}
                                            render={({ field }) => <Input.TextArea {...field} rows={4} placeholder="Enter description" size="large" />}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label={<span style={{ color: 'var(--text-primary)' }}>Start Date</span>}
                                        validateStatus={errors.startDate ? 'error' : ''}
                                        help={errors.startDate?.message}
                                    >
                                        <Controller
                                            name="startDate"
                                            control={control}
                                            render={({ field }) => (
                                                <DatePicker
                                                    {...field}
                                                    style={{ width: '100%' }}
                                                    size="large"
                                                    value={field.value ? dayjs(field.value) : null} // Convert Date to Dayjs
                                                    onChange={(date) => field.onChange(date ? date.toDate() : null)} // Convert Dayjs to Date
                                                />
                                            )}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label={<span style={{ color: 'var(--text-primary)' }}>End Date</span>}
                                        validateStatus={errors.endDate ? 'error' : ''}
                                        help={errors.endDate?.message}
                                    >
                                        <Controller
                                            name="endDate"
                                            control={control}
                                            render={({ field }) => (
                                                <DatePicker
                                                    {...field}
                                                    style={{ width: '100%' }}
                                                    size="large"
                                                    value={field.value ? dayjs(field.value) : null} // Convert Date to Dayjs
                                                    onChange={(date) => field.onChange(date ? date.toDate() : null)} // Convert Dayjs to Date
                                                />
                                            )}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label={<span style={{ color: 'var(--text-primary)' }}>Status</span>}
                                        validateStatus={errors.status ? 'error' : ''}
                                        help={errors.status?.message}
                                    >
                                        <Controller
                                            name="status"
                                            control={control}
                                            render={({ field }) => (
                                                <Select {...field} placeholder="Select status" size="large">
                                                    <Option value="Pending">Pending</Option>
                                                    <Option value="Completed">Completed</Option>
                                                </Select>
                                            )}
                                        />
                                    </Form.Item>
                                </Col>

                                <Col span={12}>
                                    <Form.Item
                                        label={<span style={{ color: 'var(--text-primary)' }}>Effort (Hrs)</span>}
                                        validateStatus={errors.effort ? 'error' : ''}
                                        help={errors.effort?.message}
                                    >
                                        <Controller
                                            name="effort"
                                            control={control}
                                            render={({ field }) => (
                                                <InputNumber
                                                    {...field}
                                                    style={{ width: '100%' }}
                                                    min={0}
                                                    placeholder="Enter hours"
                                                    size="large"
                                                    onChange={(value) => field.onChange(value)} // Ensure number type
                                                />
                                            )}
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Form.Item style={{ marginTop: '20px', textAlign: 'right' }}>
                                <Space>
                                    <Button onClick={() => navigate('/tasks')} size="large">
                                        Cancel
                                    </Button>
                                    <Button type="primary" htmlType="submit" size="large">
                                        Create Task
                                    </Button>
                                </Space>
                            </Form.Item>
                        </Form>
                    </Card>
                </div>
            </Content>
        </Layout>
    );
};

export default AddTask;
