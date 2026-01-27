import React from 'react';
import { Layout, Typography, Form, Input, DatePicker, Select, InputNumber, Button, Card, Row, Col, Space } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from "react-router-dom";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { notification } from 'antd';
import dayjs from 'dayjs';
import moment from 'moment';

import { useAppContext } from "../../services/contextConfig";
import { addTaskApi } from "./AddTask.api";


const { Content } = Layout;
const { Title } = Typography;
const { Option } = Select;

// 1. Define Zod Schema
const addTaskSchema = z.object({
	taskName: z.string().min(1, "Task Name is required"),
	description: z.string().min(1, "Description is required"),
	taskStartDate: (z.any().refine((val) => val instanceof Date, {
		message: "Start Date is required",
	}) as unknown) as z.ZodType<Date>,
	taskEndDate: (z.any().refine((val) => val instanceof Date, {
		message: "End Date is required",
	}) as unknown) as z.ZodType<Date>,
	taskStatus: z.enum(["Pending", "Completed"], {
		errorMap: () => ({ message: "Status is required" }),
	}),
	totalEffortHours: z.number({
		required_error: "Effort is required",
		invalid_type_error: "Effort must be a number",
	}).min(0, "Effort must be positive"),
}).refine((data) => data.taskEndDate >= data.taskStartDate, {
	message: "End date must be greater than start date",
	path: ["taskEndDate"],
}).refine((data) => data.totalEffortHours > 0, {
	message: "Effort must be more than 0",
	path: ["totalEffortHours"],
});

type AddTaskFormValues = z.infer<typeof addTaskSchema>;

const AddTask = () => {
	const navigate = useNavigate(); // Hook for navigation

	const { user } = useAppContext();
	const { control, handleSubmit, formState: { errors } } = useForm<AddTaskFormValues>({
		resolver: zodResolver(addTaskSchema),
		defaultValues: {
			taskStatus: 'Pending', // Ensure placeholder shows
			totalEffortHours: 0,
		}
	});

	const onSubmit = (data: AddTaskFormValues) => {
		const formattedData = {
			...data,
			taskStartDate: moment(data.taskStartDate).format('YYYY-MM-DD'),
			taskEndDate: moment(data.taskEndDate).format('YYYY-MM-DD'),
			userId: user?._id,
		};
		console.log("Form Submitted:", formattedData);
		addTaskApi(formattedData).then((res) => {
			notification.success({
				message: 'Success',
				description: 'Task added successfully',
			});
			navigate('/tasks');
		}).catch((err) => {
			notification.error({
				message: 'Error',
				description: 'Failed to add task',
			});
		});
		// Here you would typically send data to your backend
		// navigate('/tasks'); // Navigate back after submit (mimicking success)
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
										validateStatus={errors.taskStartDate ? 'error' : ''}
										help={errors.taskStartDate?.message}
									>
										<Controller
											name="taskStartDate"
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
										validateStatus={errors.taskEndDate ? 'error' : ''}
										help={errors.taskEndDate?.message}
									>
										<Controller
											name="taskEndDate"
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
										validateStatus={errors.taskStatus ? 'error' : ''}
										help={errors.taskStatus?.message}
									>
										<Controller
											name="taskStatus"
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
										validateStatus={errors.totalEffortHours ? 'error' : ''}
										help={errors.totalEffortHours?.message}
									>
										<Controller
											name="totalEffortHours"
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
