---
sidebar_position: 4
---

# Humanoid Modeling with URDF

This chapter covers the creation of humanoid robot models using URDF (Unified Robot Description Format). URDF is an XML-based format that describes the physical and visual properties of a robot, including links, joints, and sensors.

## URDF Structure

URDF (Unified Robot Description Format) is an XML-based format used in ROS to describe robot models. A URDF file defines the physical structure of a robot, including its links (rigid bodies), joints (connections between links), and additional properties like visual appearance, collision properties, and inertial properties.

### Basic URDF Components

A basic URDF file contains:

1. **Robot tag**: The root element that contains the entire robot description
2. **Links**: Rigid bodies that make up the robot's structure
3. **Joints**: Connections between links that allow relative motion
4. **Materials**: Visual properties for rendering
5. **Gazebo plugins**: Simulation-specific extensions (optional)

### Basic Structure Example

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Links define the rigid bodies -->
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

  <!-- Joints define the connections -->
  <joint name="head_joint" type="fixed">
    <parent link="base_link"/>
    <child link="head"/>
    <origin xyz="0 0 0.25"/>
  </joint>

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
</robot>
```

## Links for Humanoid Robots

Links represent the rigid bodies of a robot. For humanoid robots, links typically correspond to body parts like the torso, head, arms, and legs.

### Link Components

Each link contains three main elements:

1. **Visual**: Defines how the link appears in visualizations
2. **Collision**: Defines the collision boundaries for physics simulation
3. **Inertial**: Defines the physical properties like mass and inertia

### Visual Element

The visual element describes how the link appears in visualizations and simulation environments:

```xml
<visual>
  <origin xyz="0 0 0" rpy="0 0 0"/>
  <geometry>
    <!-- Geometry can be box, cylinder, sphere, or mesh -->
    <box size="0.1 0.1 0.5"/>
  </geometry>
  <material name="red">
    <color rgba="1 0 0 1"/>
  </material>
</visual>
```

### Collision Element

The collision element defines the boundaries for collision detection:

```xml
<collision>
  <origin xyz="0 0 0" rpy="0 0 0"/>
  <geometry>
    <box size="0.1 0.1 0.5"/>
  </geometry>
</collision>
```

### Inertial Element

The inertial element defines the physical properties of the link:

```xml
<inertial>
  <mass value="1.0"/>
  <origin xyz="0 0 0" rpy="0 0 0"/>
  <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/>
</inertial>
```

## Joints for Humanoids

Joints define the connections between links and specify how they can move relative to each other. For humanoid robots, different joint types are used to model the various degrees of freedom in human-like movement.

### Joint Types

1. **Fixed**: No movement allowed (0 DOF)
2. **Revolute**: Rotational movement around an axis (1 DOF)
3. **Continuous**: Continuous rotational movement (1 DOF, no limits)
4. **Prismatic**: Linear sliding movement (1 DOF)
5. **Floating**: 6 DOF with no constraints
6. **Planar**: Movement on a plane (3 DOF)

### Joint Definition

```xml
<joint name="shoulder_joint" type="revolute">
  <parent link="torso"/>
  <child link="upper_arm"/>
  <origin xyz="0.2 0 0.3" rpy="0 0 0"/>
  <axis xyz="0 1 0"/>
  <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  <dynamics damping="0.1" friction="0.0"/>
</joint>
```

### Humanoid-Specific Joint Examples

#### Hip Joint (Ball Joint Simulation)
```xml
<!-- For a humanoid hip, you might use multiple joints to simulate ball joint motion -->
<joint name="hip_yaw" type="revolute">
  <parent link="torso"/>
  <child link="thigh"/>
  <axis xyz="0 0 1"/>
  <limit lower="-0.5" upper="0.5" effort="200" velocity="2"/>
</joint>

<joint name="hip_pitch" type="revolute">
  <parent link="thigh"/>
  <child link="shin"/>
  <axis xyz="0 1 0"/>
  <limit lower="-1.57" upper="0.5" effort="200" velocity="2"/>
</joint>
```

## Sensors for Humanoids

Sensors in URDF are represented as additional links connected to the main robot structure. Common sensors for humanoid robots include:

- **IMU (Inertial Measurement Unit)**: Measures orientation and acceleration
- **Cameras**: Visual sensors
- **Force/Torque sensors**: Measure forces at joints
- **LIDAR**: Range sensors

### Adding an IMU Sensor

```xml
<link name="imu_link">
  <inertial>
    <mass value="0.1"/>
    <origin xyz="0 0 0"/>
    <inertia ixx="0.0001" ixy="0" ixz="0" iyy="0.0001" iyz="0" izz="0.0001"/>
  </inertial>
</link>

<joint name="imu_joint" type="fixed">
  <parent link="torso"/>
  <child link="imu_link"/>
  <origin xyz="0 0 0.1" rpy="0 0 0"/>
</joint>

<gazebo reference="imu_link">
  <sensor type="imu" name="imu_sensor">
    <always_on>true</always_on>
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
</gazebo>
```

## Complete Humanoid URDF Example

Here's a more complete example of a simple humanoid robot:

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">

  <!-- Torso -->
  <link name="torso">
    <visual>
      <origin xyz="0 0 0.4" rpy="0 0 0"/>
      <geometry>
        <box size="0.3 0.2 0.8"/>
      </geometry>
      <material name="light_gray">
        <color rgba="0.7 0.7 0.7 1"/>
      </material>
    </visual>
    <collision>
      <origin xyz="0 0 0.4" rpy="0 0 0"/>
      <geometry>
        <box size="0.3 0.2 0.8"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="10"/>
      <origin xyz="0 0 0.4"/>
      <inertia ixx="0.5" ixy="0" ixz="0" iyy="0.5" iyz="0" izz="0.2"/>
    </inertial>
  </link>

  <!-- Head -->
  <link name="head">
    <visual>
      <geometry>
        <sphere radius="0.15"/>
      </geometry>
      <material name="skin">
        <color rgba="0.8 0.6 0.4 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <sphere radius="0.15"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="2"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.01"/>
    </inertial>
  </link>

  <joint name="neck_joint" type="revolute">
    <parent link="torso"/>
    <child link="head"/>
    <origin xyz="0 0 0.85" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-0.5" upper="0.5" effort="10" velocity="1"/>
  </joint>

  <!-- Left Arm -->
  <link name="left_upper_arm">
    <visual>
      <origin xyz="0 0 -0.15" rpy="1.57 0 0"/>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
    <collision>
      <origin xyz="0 0 -0.15" rpy="1.57 0 0"/>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <origin xyz="0 0 -0.15"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.005"/>
    </inertial>
  </link>

  <joint name="left_shoulder_joint" type="revolute">
    <parent link="torso"/>
    <child link="left_upper_arm"/>
    <origin xyz="0.2 0 0.5" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="50" velocity="2"/>
  </joint>

  <!-- Right Arm -->
  <link name="right_upper_arm">
    <visual>
      <origin xyz="0 0 -0.15" rpy="1.57 0 0"/>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
    <collision>
      <origin xyz="0 0 -0.15" rpy="1.57 0 0"/>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <origin xyz="0 0 -0.15"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.005"/>
    </inertial>
  </link>

  <joint name="right_shoulder_joint" type="revolute">
    <parent link="torso"/>
    <child link="right_upper_arm"/>
    <origin xyz="-0.2 0 0.5" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="50" velocity="2"/>
  </joint>

</robot>
```

## Visualization Instructions using RViz

To visualize your URDF model in RViz:

### 1. Launch RViz
```bash
ros2 run rviz2 rviz2
```

### 2. Add RobotModel Display
- In the "Displays" panel, click "Add"
- Select "RobotModel" under "By display type"
- In the RobotModel settings:
  - Set "Robot Description" to the name of your URDF parameter (e.g., "robot_description")
  - Set "TF Prefix" if using multiple robots

### 3. Load URDF in ROS
To properly visualize your URDF in ROS, you need to load it as a parameter:

```bash
# Method 1: Using xacro (if your URDF is in xacro format)
ros2 run xacro xacro /path/to/your/robot.urdf.xacro --ros-args -p robot_description:=

# Method 2: Direct parameter loading
ros2 param set /robot_state_publisher robot_description "$(cat /path/to/your/robot.urdf)"
```

### 4. Robot State Publisher
To visualize joint movements, you'll need the robot_state_publisher:

```bash
ros2 run robot_state_publisher robot_state_publisher --ros-args -p robot_description:="$(cat /path/to/your/robot.urdf)"
```

## Theory → Implementation → Applications Flow

### Theory
URDF provides a standardized way to describe robot kinematics and dynamics, enabling simulation, visualization, and control of robotic systems. For humanoid robots, proper URDF modeling is essential for realistic simulation and control.

### Implementation
The examples demonstrate how to create proper URDF descriptions for humanoid robots, including appropriate joints, links, and sensors that represent human-like movement capabilities.

### Applications
Well-structured URDF models are essential for robot simulation, motion planning, control system development, and hardware-in-the-loop testing of humanoid robots.

## Learning Outcomes

After completing this chapter, you should be able to:
1. Create URDF files describing humanoid robot structures
2. Define appropriate links and joints for human-like movement
3. Add sensors to humanoid robot models
4. Visualize URDF models in RViz
5. Understand the relationship between URDF and robot simulation

## Practical Exercises

1. Create a complete humanoid model with at least 10 links and appropriate joints
2. Add IMU and camera sensors to your humanoid model
3. Visualize your model in RViz and verify proper joint movement
4. Create a simple walking gait pattern by animating joint positions
5. Validate your URDF using the check_urdf tool: `check_urdf your_robot.urdf`