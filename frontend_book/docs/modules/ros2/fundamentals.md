---
sidebar_position: 2
---

# ROS 2 Fundamentals

This chapter covers the core concepts of ROS 2, the Robot Operating System. ROS 2 serves as the "nervous system" of robotic applications, enabling communication and coordination between different components.

## ROS 2 as Robot Middleware

ROS 2 is a middleware framework that provides services designed for a heterogeneous computer cluster. It includes hardware abstraction, device drivers, libraries, visualizers, message-passing, package management, and more. As middleware, ROS 2 facilitates communication between different software components without requiring them to understand the underlying hardware implementation.

The architecture of ROS 2 is designed to be:
- **Distributed**: Components can run on different machines
- **Language Independent**: Supports multiple programming languages (C++, Python, etc.)
- **Real-time Capable**: Can be used in real-time systems with proper configuration
- **Secure**: Built-in security features for safe deployment

## Nodes

A **node** is an executable that uses ROS 2 to communicate with other nodes. Nodes are the fundamental building blocks of a ROS 2 system. Each node performs a specific function and communicates with other nodes through topics, services, or actions.

Key characteristics of nodes:
- Each node runs a single process
- Nodes are lightweight and focused on a single task
- Multiple nodes can run simultaneously
- Nodes can be written in different programming languages
- Nodes must be part of a ROS 2 graph to communicate

### Creating a Node

When you create a node, you're defining a specific functionality within your robotic system. A node might control a sensor, process data, or control a motor. The node's purpose should be clear and focused.

## Topics

**Topics** enable asynchronous communication between nodes using a publish/subscribe model. A node can publish data to a topic, and other nodes can subscribe to that topic to receive the data.

Characteristics of topics:
- **Unidirectional**: Data flows from publishers to subscribers
- **Many-to-many**: Multiple publishers can publish to the same topic; multiple subscribers can subscribe to the same topic
- **Asynchronous**: Publishers and subscribers don't need to be synchronized
- **Typed**: Each topic has a specific message type that defines the structure of the data

### Quality of Service (QoS)

ROS 2 topics support Quality of Service settings that allow you to configure how messages are delivered:
- **Reliability**: Whether messages are guaranteed to be delivered
- **Durability**: Whether late-joining subscribers receive previous messages
- **History**: How many messages to store for late joiners
- **Depth**: How many messages to store in the history

## Services

**Services** enable synchronous request/response communication between nodes. A service client sends a request to a service server, which processes the request and sends back a response.

Characteristics of services:
- **Synchronous**: The client waits for a response before continuing
- **Bidirectional**: Data flows both ways (request and response)
- **One-to-one**: Each request is handled by a single server
- **Typed**: Both request and response have specific message types

Services are appropriate for operations that:
- Have a clear request/response pattern
- Are relatively fast (under a few seconds)
- Don't need to maintain state between calls
- Need guaranteed delivery and processing

## Actions

**Actions** are a more complex communication pattern that combines features of both topics and services. Actions are appropriate for long-running tasks that may take seconds or minutes to complete.

Components of an action:
- **Goal**: The request sent to the action server
- **Feedback**: Optional messages sent from server to client during execution
- **Result**: The final response sent from server to client

Actions are appropriate for operations that:
- Take a long time to complete
- Need to provide periodic feedback
- Can be canceled during execution
- Need to track progress

## Practical Example: Minimal Publisher and Subscriber

Let's look at a practical example of a publisher and subscriber in Python using rclpy:

### Publisher Example

```python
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

### Subscriber Example

```python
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

To run these examples:
1. Save the publisher code as `minimal_publisher.py`
2. Save the subscriber code as `minimal_subscriber.py`
3. In separate terminals, run:
   - `python3 minimal_publisher.py`
   - `python3 minimal_subscriber.py`

## Theory → Implementation → Applications Flow

### Theory
ROS 2 provides a distributed computing framework that enables different components of a robotic system to communicate effectively. The publish/subscribe model (topics), request/response model (services), and goal-oriented model (actions) provide flexible communication patterns for different use cases.

### Implementation
The practical examples demonstrate how to implement basic communication patterns in Python using the rclpy client library. Each node follows the same basic structure: initialize, create communication interfaces, and spin to process messages.

### Applications
These fundamental concepts apply to real-world robotic systems where sensors publish data, controllers subscribe to sensor data, and services coordinate complex operations. Understanding these patterns is essential for building robust robotic applications.

## Learning Outcomes

After completing this chapter, you should be able to:
1. Explain the purpose and function of nodes in ROS 2
2. Describe the differences between topics, services, and actions
3. Implement a simple publisher and subscriber in Python
4. Understand when to use each communication pattern
5. Configure Quality of Service settings for topics

## Practical Exercises

1. Modify the publisher example to publish a different type of message (e.g., Int32 or Float32)
2. Create a publisher and subscriber that communicate using a custom message type
3. Implement a service server and client that performs a simple calculation
4. Experiment with different Quality of Service settings and observe their effects