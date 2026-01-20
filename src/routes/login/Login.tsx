import { useState } from "react";
import { Card, Form, Input, Button, Typography, Space } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppContext } from "../../services/contextConfig";
import { validateUser } from "./Login.api";
import "./Login.css";

const { Title, Text } = Typography;

// Define Zod Schema
const loginSchema = z.object({
  username: z
    .string()
    .min(3, { message: "Username must be at least 3 characters" })
    .max(20, { message: "Username must be at most 20 characters" }),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login = () => {
  /* Fix: useState returns an array [value, setter], not an object */
  const [error, setError] = useState<string | null>(null);
  const { setUser } = useAppContext();
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
    },
  });

  // Empty handler function
  const handleLogin = async (data: LoginFormData) => {
    // validate the user with local /user API
    validateUser(data.username).then((res) => {
      // set the context api
      setUser({ ...res });
      // navigate to the task view page
      navigate("/");
    }).catch((err) => {
      // display an error on the home page
      setError(err?.response?.data?.message || 'Something went wrong');
    });
  };

  return (
    <div className="login-container">
      <Card className="login-card">
        <Title level={2} className="login-title">
          Welcome to Todo App
        </Title>
        <Form onFinish={handleSubmit(handleLogin)} layout="vertical">
          <Form.Item
            validateStatus={errors.username ? "error" : ""}
            help={errors.username?.message}
          >
            <Controller
              name="username"
              control={control}
              render={({ field: { onChange, ...field } }) => (
                <Input
                  {...field}
                  onChange={(e) => {
                    // You can add your custom logic here
                    if (error) {
                      setError(null);
                    }

                    // IMPORTANT: You must call the original onChange from react-hook-form
                    // so it updates the internal form state
                    onChange(e);
                  }}
                  size="large"
                  placeholder="Enter your username"
                  prefix={<UserOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
                  status={errors.username ? "error" : ""}
                />
              )}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              className="login-form-button"
            >
              Access
            </Button>
          </Form.Item>

          {/* Place for generic error display if needed later */}
          <div style={{ minHeight: '24px' }}>
            <Text type="danger">{error}</Text>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
