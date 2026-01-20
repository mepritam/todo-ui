import { Modal, Form, Select, Typography, Descriptions, Tag } from "antd";
import { useEffect } from "react";
import type { Task } from "./ViewList";

interface TaskModalProps {
    open: boolean;
    task: Task | null;
    onClose: () => void;
    onSave: (taskId: string, newStatus: string) => void;
}

const { Text } = Typography;

const TaskModal = ({ open, task, onClose, onSave }: TaskModalProps) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (task) {
            form.setFieldsValue({ taskStatus: task.taskStatus });
        }
    }, [task, form]);

    const handleOk = () => {
        form
            .validateFields()
            .then((values) => {
                if (task) {
                    onSave(task.id, values.taskStatus);
                    onClose();
                }
            })
            .catch((info) => {
                console.log("Validate Failed:", info);
            });
    };

    if (!task) return null;

    return (
        <Modal
            title={<Text strong style={{ fontSize: '1.2rem' }}>Task Details</Text>}
            open={open}
            onOk={handleOk}
            onCancel={onClose}
            okText="Save Status"
            centered
        >
            <Descriptions column={1} bordered size="small" style={{ marginBottom: 24 }}>
                <Descriptions.Item label="Task Name">{task.taskName}</Descriptions.Item>
                <Descriptions.Item label="Description">{task.description}</Descriptions.Item>
                <Descriptions.Item label="Effort">{task.totalEffortHours} Hours</Descriptions.Item>
                <Descriptions.Item label="Start Date">
                    {new Date(task.taskStartDate).toLocaleDateString()}
                </Descriptions.Item>
                <Descriptions.Item label="End Date">
                    {new Date(task.taskEndDate).toLocaleDateString()}
                </Descriptions.Item>
            </Descriptions>

            <Form form={form} layout="vertical">
                <Form.Item
                    name="taskStatus"
                    label="Status"
                    rules={[{ required: true, message: "Please select a status" }]}
                >
                    <Select>
                        <Select.Option value="Pending">
                            <Tag color="orange">Pending</Tag>
                        </Select.Option>
                        <Select.Option value="In-Progress">
                            <Tag color="blue">In-Progress</Tag>
                        </Select.Option>
                        <Select.Option value="Completed">
                            <Tag color="green">Completed</Tag>
                        </Select.Option>
                    </Select>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default TaskModal;
