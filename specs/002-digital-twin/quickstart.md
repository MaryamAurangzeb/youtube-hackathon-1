# Quickstart Guide: Module 2 - The Digital Twin (Gazebo & Unity)

## Overview
This guide provides a quick setup and introduction to Module 2 of the Physical AI & Humanoid Robotics textbook, covering Gazebo physics simulation, Unity digital twins, and sensor simulation.

## Prerequisites
- Basic understanding of robotics concepts
- Familiarity with command-line interfaces
- Basic knowledge of simulation environments (helpful but not required)

## Environment Setup

### 1. Install Gazebo
```bash
# For Ubuntu (with ROS installed):
sudo apt install gazebo libgazebo-dev

# Or install standalone Gazebo Garden (recommended):
# Follow installation guide at: http://gazebosim.org/docs/garden/install_ubuntu/
```

### 2. Verify Gazebo Installation
```bash
gazebo --version
gz sim --version  # For Gazebo Garden
```

### 3. Install Unity (Personal License)
```bash
# Download Unity Hub from https://unity.com/download
# Install Unity 2022.3 LTS or later with:
# - Universal Render Pipeline (URP) or High Definition Render Pipeline (HDRP)
# - Physics components
# - XR components (if needed for VR/AR)
```

### 4. Install ROS (if not already installed)
```bash
# Follow the official installation guide for your OS:
# Ubuntu: https://docs.ros.org/en/humble/Installation/Ubuntu-Install-Debians.html
# Windows: https://docs.ros.org/en/humble/Installation/Windows-Install-Binary.html
# macOS: https://docs.ros.org/en/humble/Installation/macOS-Install-Binary.html
source /opt/ros/humble/setup.bash
```

## Chapter 1: Physics Simulation with Gazebo

### Creating a Simple World
Create a basic world file (save as `simple_world.sdf`):

```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <world name="simple_world">
    <!-- Include a ground plane -->
    <include>
      <uri>model://ground_plane</uri>
    </include>

    <!-- Include a sun light -->
    <include>
      <uri>model://sun</uri>
    </include>

    <!-- Create a simple box model -->
    <model name="box">
      <pose>0 0 0.5 0 0 0</pose>
      <link name="link">
        <collision name="collision">
          <geometry>
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
        </collision>
        <visual name="visual">
          <geometry>
            <box>
              <size>1 1 1</size>
            </box>
          </geometry>
          <material>
            <ambient>0.5 0 0 1</ambient>
            <diffuse>1 0 0 1</diffuse>
          </material>
        </visual>
        <inertial>
          <mass>1.0</mass>
          <inertia>
            <ixx>0.166667</ixx>
            <ixy>0</ixy>
            <ixz>0</ixz>
            <iyy>0.166667</iyy>
            <iyz>0</iyz>
            <izz>0.166667</izz>
          </inertia>
        </inertial>
      </link>
    </model>
  </world>
</sdf>
```

### Running the Simulation
```bash
# Launch Gazebo with your world
gazebo simple_world.sdf

# Or with Gazebo Garden:
gz sim -r simple_world.sdf
```

### Adding Physics Properties
Gazebo models can include physics properties like gravity, damping, and friction:

```xml
<physics type="ode">
  <gravity>0 0 -9.8</gravity>
  <max_step_size>0.001</max_step_size>
  <real_time_factor>1</real_time_factor>
  <real_time_update_rate>1000</real_time_update_rate>
</physics>
```

## Chapter 2: High-Fidelity Digital Twins with Unity

### Creating a Basic Scene
1. Open Unity Hub and create a new 3D project
2. Create a new scene (File > New Scene)
3. Add basic elements:
   - A plane as the ground
   - A cube as an object
   - A directional light

### Setting up Materials and Lighting
```csharp
// Example Unity C# script for material properties
using UnityEngine;

public class MaterialSetup : MonoBehaviour
{
    public Color surfaceColor = Color.gray;

    void Start()
    {
        Renderer renderer = GetComponent<Renderer>();
        if (renderer != null)
        {
            renderer.material.color = surfaceColor;
            // Add physically-based material properties
            renderer.material.EnableKeyword("_METALLICGLOSSMAP");
            renderer.material.SetFloat("_Metallic", 0.2f);
            renderer.material.SetFloat("_Smoothness", 0.7f);
        }
    }
}
```

### Human-Robot Interaction Setup
```csharp
// Example script for basic interaction
using UnityEngine;

public class RobotInteraction : MonoBehaviour
{
    public float interactionDistance = 3.0f;

    void Update()
    {
        if (Input.GetKeyDown(KeyCode.E))
        {
            RaycastHit hit;
            if (Physics.Raycast(transform.position, transform.forward, out hit, interactionDistance))
            {
                if (hit.collider.CompareTag("Robot"))
                {
                    // Handle robot interaction
                    Debug.Log("Interacting with robot!");
                }
            }
        }
    }
}
```

## Chapter 3: Sensor Simulation

### LiDAR Simulation Example
```xml
<!-- LiDAR sensor definition in SDF -->
<sensor name="lidar_sensor" type="ray">
  <pose>0.1 0 0.1 0 0 0</pose>
  <ray>
    <scan>
      <horizontal>
        <samples>640</samples>
        <resolution>1</resolution>
        <min_angle>-1.570796</min_angle>  <!-- -90 degrees -->
        <max_angle>1.570796</max_angle>   <!-- 90 degrees -->
      </horizontal>
    </scan>
    <range>
      <min>0.1</min>
      <max>10.0</max>
      <resolution>0.01</resolution>
    </range>
  </ray>
  <always_on>1</always_on>
  <update_rate>10</update_rate>
  <visualize>true</visualize>
</sensor>
```

### Depth Camera Simulation
```xml
<!-- Depth camera sensor definition in SDF -->
<sensor name="depth_camera" type="depth">
  <pose>0 0 0.2 0 0 0</pose>
  <camera>
    <horizontal_fov>1.047</horizontal_fov>  <!-- 60 degrees -->
    <image>
      <width>640</width>
      <height>480</height>
      <format>R8G8B8</format>
    </image>
    <clip>
      <near>0.1</near>
      <far>10</far>
    </clip>
  </camera>
  <always_on>1</always_on>
  <update_rate>30</update_rate>
  <visualize>true</visualize>
</sensor>
```

### IMU Simulation
```xml
<!-- IMU sensor definition in SDF -->
<sensor name="imu_sensor" type="imu">
  <pose>0 0 0.1 0 0 0</pose>
  <always_on>1</always_on>
  <update_rate>100</update_rate>
  <imu>
    <angular_velocity>
      <x>
        <noise type="gaussian">
          <mean>0.0</mean>
          <stddev>2e-4</stddev>
        </noise>
      </x>
      <y>
        <noise type="gaussian">
          <mean>0.0</mean>
          <stddev>2e-4</stddev>
        </noise>
      </y>
      <z>
        <noise type="gaussian">
          <mean>0.0</mean>
          <stddev>2e-4</stddev>
        </noise>
      </z>
    </angular_velocity>
    <linear_acceleration>
      <x>
        <noise type="gaussian">
          <mean>0.0</mean>
          <stddev>1.7e-2</stddev>
        </noise>
      </x>
      <y>
        <noise type="gaussian">
          <mean>0.0</mean>
          <stddev>1.7e-2</stddev>
        </noise>
      </y>
      <z>
        <noise type="gaussian">
          <mean>0.0</mean>
          <stddev>1.7e-2</stddev>
        </noise>
      </z>
    </linear_acceleration>
  </imu>
</sensor>
```

## Connecting Sensor Data to AI Systems
```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan, Image, Imu
import numpy as np

class SensorDataProcessor(Node):
    def __init__(self):
        super().__init__('sensor_data_processor')

        # Subscribe to sensor data
        self.lidar_sub = self.create_subscription(
            LaserScan, '/lidar_scan', self.lidar_callback, 10)
        self.camera_sub = self.create_subscription(
            Image, '/camera/image_raw', self.camera_callback, 10)
        self.imu_sub = self.create_subscription(
            Imu, '/imu/data', self.imu_callback, 10)

    def lidar_callback(self, msg):
        # Process LiDAR data
        ranges = np.array(msg.ranges)
        # Apply AI algorithm to LiDAR data
        self.process_lidar_ai(ranges)

    def camera_callback(self, msg):
        # Process camera data
        image = np.reshape(msg.data, (msg.height, msg.width, 3))
        # Apply computer vision algorithm
        self.process_vision_ai(image)

    def imu_callback(self, msg):
        # Process IMU data
        linear_acc = [msg.linear_acceleration.x,
                      msg.linear_acceleration.y,
                      msg.linear_acceleration.z]
        # Apply control algorithm
        self.process_control_ai(linear_acc)

def main(args=None):
    rclpy.init(args=args)
    processor = SensorDataProcessor()

    try:
        rclpy.spin(processor)
    except KeyboardInterrupt:
        pass
    finally:
        processor.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Next Steps
- Complete the exercises in each chapter
- Experiment with different physics parameters in Gazebo
- Create more complex Unity scenes with realistic materials
- Try combining multiple sensor types for perception tasks
- Connect your simulated sensors to real AI and control systems