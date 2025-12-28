# Quickstart Guide: Module 1 - The Robotic Nervous System (ROS 2)

## Overview
This guide provides a quick setup and introduction to Module 1 of the Physical AI & Humanoid Robotics textbook, covering ROS 2 fundamentals, Python-ROS integration, and URDF humanoid modeling.

## Prerequisites
- Basic understanding of Python programming
- Familiarity with command-line interfaces
- Basic knowledge of robotics concepts (helpful but not required)

## Environment Setup

### 1. Install ROS 2 Humble Hawksbill
```bash
# Follow the official installation guide for your OS:
# Ubuntu: https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debians.html
# Windows: https://docs.ros.org/en/humble/Installation/Windows-Install-Binary.html
# macOS: https://docs.ros.org/en/humble/Installation/macOS-Install-Binary.html
```

### 2. Verify ROS 2 Installation
```bash
source /opt/ros/humble/setup.bash
ros2 --version
```

### 3. Install Python Dependencies
```bash
pip3 install rclpy
```

### 4. Set up Workspace
```bash
mkdir -p ~/ros2_textbook_ws/src
cd ~/ros2_textbook_ws
colcon build
source install/setup.bash
```

## Chapter 1: ROS 2 Fundamentals

### Creating Your First Node
```python
# Save as minimal_publisher.py
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World: %d' % self.i
        self.publisher.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

Run the publisher:
```bash
python3 minimal_publisher.py
```

### Creating a Subscriber
```python
# Save as minimal_subscriber.py
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalSubscriber(Node):
    def __init__(self):
        super().__init__('minimal_subscriber')
        self.subscription = self.create_subscription(
            String,
            'topic',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info('I heard: "%s"' % msg.data)

def main(args=None):
    rclpy.init(args=args)
    minimal_subscriber = MinimalSubscriber()
    rclpy.spin(minimal_subscriber)
    minimal_subscriber.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

Run the subscriber in a new terminal:
```bash
python3 minimal_subscriber.py
```

## Chapter 2: Python-ROS Integration

### Creating a Service Server
```python
# Save as add_two_ints_server.py
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class MinimalService(Node):
    def __init__(self):
        super().__init__('minimal_service')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info('Incoming request\na: %d b: %d' % (request.a, request.b))
        return response

def main(args=None):
    rclpy.init(args=args)
    minimal_service = MinimalService()
    rclpy.spin(minimal_service)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Creating a Service Client
```python
# Save as add_two_ints_client.py
import sys
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class MinimalClient(Node):
    def __init__(self):
        super().__init__('minimal_client')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('service not available, waiting again...')
        self.req = AddTwoInts.Request()

    def send_request(self, a, b):
        self.req.a = a
        self.req.b = b
        self.future = self.cli.call_async(self.req)
        rclpy.spin_until_future_complete(self, self.future)
        return self.future.result()

def main(args=None):
    rclpy.init(args=args)
    minimal_client = MinimalClient()
    response = minimal_client.send_request(int(sys.argv[1]), int(sys.argv[2]))
    minimal_client.get_logger().info(
        'Result of add_two_ints: for %d + %d = %d' %
        (int(sys.argv[1]), int(sys.argv[2]), response.sum))
    minimal_client.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Chapter 3: URDF Humanoid Modeling

### Basic URDF Robot Model
```xml
<!-- Save as simple_humanoid.urdf -->
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Base Link -->
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.5 0.5 0.2"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.5 0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="1" ixy="0" ixz="0" iyy="1" iyz="0" izz="1"/>
    </inertial>
  </link>

  <!-- Head -->
  <link name="head">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
      <material name="white">
        <color rgba="1 1 1 1"/>
      </material>
    </visual>
  </link>

  <joint name="head_joint" type="fixed">
    <parent link="base_link"/>
    <child link="head"/>
    <origin xyz="0 0 0.25"/>
  </joint>
</robot>
```

### Visualizing the Robot
```bash
# Install rviz2 if not already installed
sudo apt install ros-humble-rviz2

# Launch RViz to visualize the robot
ros2 run rviz2 rviz2
```

In RViz, add a RobotModel display and set the Robot Description parameter to your URDF file.

## Next Steps
- Complete the exercises in each chapter
- Experiment with different ROS 2 concepts
- Try building more complex URDF models
- Explore ROS 2 actions and parameters
- Connect your Python agents to real or simulated robots