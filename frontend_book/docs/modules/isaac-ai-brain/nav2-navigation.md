---
sidebar_position: 4
---

# Nav2 Navigation: Path Planning for Humanoid Robots

## Theory: Navigation Fundamentals for Humanoid Systems

### Introduction to Navigation2 (Nav2)

Navigation2 is the next-generation navigation system for ROS 2, designed to provide robust path planning and navigation capabilities. For humanoid robots, Nav2 offers:

- **Advanced Path Planning**: Sophisticated global and local planners
- **Humanoid-Specific Considerations**: Bipedal movement constraints and stability
- **Dynamic Obstacle Avoidance**: Real-time obstacle detection and avoidance
- **Multi-Layered Costmaps**: Detailed environmental representation
- **Behavior Trees**: Flexible and extensible navigation behaviors

### Key Concepts

#### Path Planning Fundamentals
Path planning for humanoid robots involves:
- **Global Planning**: Computing optimal paths from start to goal
- **Local Planning**: Real-time trajectory adjustment for obstacle avoidance
- **Kinodynamic Constraints**: Incorporating robot dynamics and stability
- **Stability Considerations**: Maintaining balance during navigation

#### Global Planners
Global planners compute paths on static costmaps:
- **A* Algorithm**: Optimal path planning with heuristic search
- **Dijkstra's Algorithm**: Shortest path computation
- **NavFn**: Fast navigation function computation
- **Theta* and Lazy Theta***: Any-angle path planning for smoother paths

#### Local Planners
Local planners handle real-time navigation:
- **DWB (Dynamic Window Approach)**: Velocity-based obstacle avoidance
- **TEB (Timed Elastic Band)**: Time-optimal trajectory planning
- **MPC (Model Predictive Control)**: Predictive control for dynamic systems
- **Humanoid-Specific Planners**: Stability-aware navigation for bipedal robots

### Humanoid Navigation Considerations

#### Bipedal Movement Constraints
Humanoid robots have unique navigation requirements:
- **Step Size Limitations**: Maximum distance between consecutive foot placements
- **Balance Maintenance**: Keeping center of mass within support polygon
- **Stability Margins**: Safety margins for dynamic walking
- **Gait Patterns**: Different walking patterns for various speeds and terrains

#### Stability and Balance
Navigation systems must consider:
- **Zero Moment Point (ZMP)**: Maintaining dynamic balance
- **Capture Point**: Predicting where to place feet for stability
- **Center of Mass (CoM) Control**: Managing CoM trajectory during movement
- **Footstep Planning**: Computing safe and stable foot placements

### Nav2 Architecture

#### Behavior Tree Framework
Nav2 uses behavior trees for navigation logic:
- **Nodes**: Actions, conditions, and decorators
- **Blackboard**: Shared memory between nodes
- **Flexibility**: Easy modification of navigation behaviors
- **Reusability**: Components can be shared across different robots

#### Costmap Layers
Multi-layered costmaps provide environmental representation:
- **Static Layer**: Static obstacles from map
- **Obstacle Layer**: Dynamic obstacles from sensors
- **Inflation Layer**: Safety margins around obstacles
- **Voxel Layer**: 3D obstacle representation
- **Humanoid-Specific Layers**: Balance and stability constraints

## Implementation: Setting Up Nav2 for Humanoid Robots

### Installation Requirements

Before installing Nav2, ensure your system meets the requirements:

- **ROS 2**: ROS 2 Humble Hawksbill or newer
- **OS**: Ubuntu 20.04/22.04
- **Dependencies**: Navigation2 packages and their dependencies
- **Sensors**: LiDAR, cameras, IMU, and odometry sources

### Installation Methods

#### Binary Installation (Recommended)

```bash
# Install Nav2 packages
sudo apt update
sudo apt install ros-humble-navigation2 ros-humble-nav2-bringup

# Install Nav2 tools
sudo apt install ros-humble-nav2-tools
```

#### Source Installation

```bash
# Create workspace
mkdir -p ~/nav2_ws/src
cd ~/nav2_ws/src

# Clone navigation2 repository
git clone -b humble https://github.com/ros-planning/navigation2.git

# Install dependencies
cd ~/nav2_ws
rosdep install -r --from-paths src --ignore-src --rosdistro humble -y

# Build workspace
colcon build --symlink-install
source install/setup.bash
```

### Basic Nav2 Configuration

Create a basic configuration for humanoid navigation:

```yaml
# config/humanoid_nav2_params.yaml
amcl:
  ros__parameters:
    use_sim_time: True
    alpha1: 0.2
    alpha2: 0.2
    alpha3: 0.2
    alpha4: 0.2
    alpha5: 0.2
    base_frame_id: "base_footprint"
    beam_skip_distance: 0.5
    beam_skip_error_threshold: 0.9
    beam_skip_threshold: 0.3
    do_beamskip: false
    global_frame_id: "map"
    lambda_short: 0.1
    laser_likelihood_max_dist: 2.0
    laser_max_range: 100.0
    laser_min_range: -1.0
    laser_model_type: "likelihood_field"
    max_beams: 60
    max_particles: 2000
    min_particles: 500
    odom_frame_id: "odom"
    pf_err: 0.05
    pf_z: 0.99
    recovery_alpha_fast: 0.0
    recovery_alpha_slow: 0.0
    resample_interval: 1
    robot_model_type: "nav2_amcl::DifferentialMotionModel"
    save_pose_rate: 0.5
    sigma_hit: 0.2
    tf_broadcast: true
    transform_tolerance: 1.0
    update_min_a: 0.2
    update_min_d: 0.25
    z_hit: 0.5
    z_max: 0.05
    z_rand: 0.5
    z_short: 0.05

bt_navigator:
  ros__parameters:
    use_sim_time: True
    global_frame: "map"
    robot_base_frame: "base_footprint"
    odom_topic: "/odom"
    bt_loop_duration: 10
    default_server_timeout: 20
    enable_groot_monitoring: True
    groot_zmq_publisher_port: 1666
    groot_zmq_server_port: 1667
    # Specify the path where the behavior tree files are located
    plugin_lib_names:
    - nav2_compute_path_to_pose_action_bt_node
    - nav2_compute_path_through_poses_action_bt_node
    - nav2_follow_path_action_bt_node
    - nav2_spin_action_bt_node
    - nav2_wait_action_bt_node
    - nav2_back_up_action_bt_node
    - nav2_clear_costmap_service_bt_node
    - nav2_is_stuck_condition_bt_node
    - nav2_goal_reached_condition_bt_node
    - nav2_goal_updated_condition_bt_node
    - nav2_initial_pose_received_condition_bt_node
    - nav2_reinitialize_global_localization_service_bt_node
    - nav2_rate_controller_bt_node
    - nav2_distance_controller_bt_node
    - nav2_speed_controller_bt_node
    - nav2_truncate_path_action_bt_node
    - nav2_goal_updater_node_bt_node
    - nav2_recovery_node_bt_node
    - nav2_pipeline_sequence_bt_node
    - nav2_round_robin_node_bt_node
    - nav2_transform_available_condition_bt_node
    - nav2_time_expired_condition_bt_node
    - nav2_path_expiring_timer_condition
    - nav2_distance_traveled_condition_bt_node
    - nav2_single_trigger_bt_node
    - nav2_is_battery_low_condition_bt_node
    - nav2_navigate_through_poses_action_bt_node
    - nav2_navigate_to_pose_action_bt_node
    - nav2_remove_passed_goals_action_bt_node
    - nav2_planner_selector_bt_node
    - nav2_controller_selector_bt_node
    - nav2_goal_checker_selector_bt_node

controller_server:
  ros__parameters:
    use_sim_time: True
    controller_frequency: 20.0
    min_x_velocity_threshold: 0.001
    min_y_velocity_threshold: 0.5
    min_theta_velocity_threshold: 0.001
    progress_checker_plugin: "progress_checker"
    goal_checker_plugin: "goal_checker"
    controller_plugins: ["FollowPath"]

    # Humanoid-specific controller configuration
    FollowPath:
      plugin: "nav2_mppi_controller::MPPIController"
      time_steps: 50
      model_dt: 0.05
      batch_size: 1000
      vx_std: 0.2
      vy_std: 0.0
      wz_std: 0.3
      vx_max: 0.5
      vx_min: -0.2
      vy_max: 0.3
      wz_max: 0.3
      sim_period: 0.05
      goal_dist_tol: 0.25
      goal_angle_tol: 0.25
      transform_tolerance: 0.1
      heading_lookahead_dist: 0.3
      oscillation_distance: 0.5
      use_vel_scaled_esdf: false
      use_cost_regulated_esdf: false
      cost_scaling_dist: 0.6
      cost_scaling_gain: 1.0
      inflation_cost_scaling_factor: 3.0
      replan_frequency: 0.0
      xy_goal_tolerance: 0.25
      stateful: true
      critics: ["BaseObstacleCritic", "GoalCritic", "PathAlignCritic", "PathFollowCritic", "PathProgressCritic", "GoalAngleCritic"]
      BaseObstacleCritic:
        scale: 0.02
        lethal_distance: 0.3
        cost_scaling_factor: 10.0
        inflation_radius: 0.3
      GoalCritic:
        scale: 2.0
        goal_dist_tol: 0.25
      PathAlignCritic:
        scale: 1.6
        path_align_cost_scale: 0.2
        forward_path_cost_scale: 0.1
      PathFollowCritic:
        scale: 0.5
        path_follow_cost_scale: 0.2
        goal_dist_tol: 0.25
      PathProgressCritic:
        scale: 0.3
        target_speed: 0.3
        path_progress_bonus: 0.05
      GoalAngleCritic:
        scale: 0.3
        threshold_to_consider_goal_angle: 0.3

local_costmap:
  local_costmap:
    ros__parameters:
      update_frequency: 5.0
      publish_frequency: 2.0
      global_frame: "odom"
      robot_base_frame: "base_footprint"
      use_sim_time: True
      rolling_window: true
      width: 6
      height: 6
      resolution: 0.05
      # Humanoid-specific inflation for stability
      inflation_radius: 0.4  # Larger for humanoid safety
      plugin_names: ["obstacle_layer", "inflation_layer"]
      plugin_types: ["nav2_costmap_2d::ObstacleLayer", "nav2_costmap_2d::InflationLayer"]
      obstacle_layer:
        plugin: "nav2_costmap_2d::ObstacleLayer"
        enabled: True
        observation_sources: ["scan"]
        scan:
          topic: "/scan"
          max_obstacle_height: 2.0
          clearing: True
          marking: True
          data_type: "LaserScan"
          raytrace_max_range: 3.0
          raytrace_min_range: 0.0
          obstacle_max_range: 2.5
          obstacle_min_range: 0.0
      inflation_layer:
        plugin: "nav2_costmap_2d::InflationLayer"
        cost_scaling_factor: 3.0
        inflation_radius: 0.4
      always_send_full_costmap: True

global_costmap:
  global_costmap:
    ros__parameters:
      update_frequency: 1.0
      publish_frequency: 0.5
      global_frame: "map"
      robot_base_frame: "base_footprint"
      use_sim_time: True
      robot_radius: 0.3  # Humanoid-specific radius
      resolution: 0.05
      track_unknown_space: false
      plugins: ["static_layer", "obstacle_layer", "inflation_layer"]
      obstacle_layer:
        plugin: "nav2_costmap_2d::ObstacleLayer"
        enabled: True
        observation_sources: ["scan"]
        scan:
          topic: "/scan"
          max_obstacle_height: 2.0
          clearing: True
          marking: True
          data_type: "LaserScan"
          raytrace_max_range: 3.0
          raytrace_min_range: 0.0
          obstacle_max_range: 2.5
          obstacle_min_range: 0.0
      static_layer:
        plugin: "nav2_costmap_2d::StaticLayer"
        map_subscribe_transient_local: True
      inflation_layer:
        plugin: "nav2_costmap_2d::InflationLayer"
        cost_scaling_factor: 3.0
        inflation_radius: 0.4
      always_send_full_costmap: True

planner_server:
  ros__parameters:
    expected_planner_frequency: 20.0
    use_sim_time: True
    planner_plugins: ["GridBased"]
    GridBased:
      plugin: "nav2_navfn_planner::NavfnPlanner"
      tolerance: 0.5
      use_astar: false
      allow_unknown: true
      planner_thread_number: 1

smoother_server:
  ros__parameters:
    use_sim_time: True
    smoother_plugins: ["simple_smoother"]
    simple_smoother:
      plugin: "nav2_smoother::SimpleSmoother"
      tolerance: 1.0e-10
      max_its: 1000
      do_refinement: True

behavior_server:
  ros__parameters:
    costmap_topic: "local_costmap/costmap_raw"
    footprint_topic: "local_costmap/published_footprint"
    cycle_frequency: 10.0
    behavior_plugins: ["spin", "backup", "wait"]
    spin:
      plugin: "nav2_behaviors::Spin"
      spin_dist: 1.57
    backup:
      plugin: "nav2_behaviors::BackUp"
      backup_dist: -0.15
      backup_speed: 0.025
    wait:
      plugin: "nav2_behaviors::Wait"
      wait_duration: 1.0

waypoint_follower:
  ros__parameters:
    loop_rate: 20
    stop_on_failure: false
    waypoint_task_executor_plugin: "wait_at_waypoint"
    wait_at_waypoint:
      plugin: "nav2_waypoint_follower::WaitAtWaypoint"
      enabled: true
      waypoint_pause_duration: 200
```

### Nav2 Launch File for Humanoid Robots

Create a launch file specifically for humanoid navigation:

```python
# launch/humanoid_nav2_launch.py
import os
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument, SetEnvironmentVariable
from launch.substitutions import LaunchConfiguration
from launch_ros.actions import Node
from nav2_common.launch import RewrittenYaml
from ament_index_python.packages import get_package_share_directory

def generate_launch_description():
    # Get the launch directory
    bringup_dir = get_package_share_directory('nav2_bringup')

    # Create launch configuration variables
    namespace = LaunchConfiguration('namespace')
    use_sim_time = LaunchConfiguration('use_sim_time')
    autostart = LaunchConfiguration('autostart')
    params_file = LaunchConfiguration('params_file')
    default_bt_xml_filename = LaunchConfiguration('default_bt_xml_filename')
    map_subscribe_transient_local = LaunchConfiguration('map_subscribe_transient_local')

    # Launch arguments
    declare_namespace_cmd = DeclareLaunchArgument(
        'namespace',
        default_value='',
        description='Top-level namespace')

    declare_use_sim_time_cmd = DeclareLaunchArgument(
        'use_sim_time',
        default_value='false',
        description='Use simulation (Gazebo) clock if true')

    declare_params_file_cmd = DeclareLaunchArgument(
        'params_file',
        default_value=os.path.join(bringup_dir, 'params', 'nav2_params.yaml'),
        description='Full path to the ROS2 parameters file to use for all launched nodes')

    declare_autostart_cmd = DeclareLaunchArgument(
        'autostart',
        default_value='true',
        description='Automatically startup the nav2 stack')

    declare_default_bt_xml_cmd = DeclareLaunchArgument(
        'default_bt_xml_filename',
        default_value=os.path.join(
            get_package_share_directory('nav2_bt_navigator'),
            'behavior_trees', 'navigate_w_replanning_and_recovery.xml'),
        description='Full path to the behavior tree xml file to use')

    declare_map_subscribe_transient_local_cmd = DeclareLaunchArgument(
        'map_subscribe_transient_local',
        default_value='false',
        description='Whether to set the map subscriber QoS to transient local')

    # Create our own temporary YAML files that include substitutions
    param_substitutions = {
        'use_sim_time': use_sim_time,
        'default_bt_xml_filename': default_bt_xml_filename,
        'autostart': autostart,
        'map_subscribe_transient_local': map_subscribe_transient_local}

    configured_params = RewrittenYaml(
        source_file=params_file,
        root_key=namespace,
        param_rewrites=param_substitutions,
        convert_types=True)

    # Nodes launching the Nav2 system
    lifecycle_manager_cmd = Node(
        package='nav2_lifecycle_manager',
        executable='lifecycle_manager',
        name='lifecycle_manager_navigation',
        namespace=namespace,
        output='screen',
        parameters=[{'use_sim_time': use_sim_time},
                   {'autostart': autostart},
                   {'node_names': ['map_server',
                                   'planner_server',
                                   'controller_server',
                                   'bt_navigator',
                                   'local_costmap',
                                   'global_costmap',
                                   'smoother_server',
                                   'behavior_server',
                                   'waypoint_follower']}])

    map_server_cmd = Node(
        package='nav2_map_server',
        executable='map_server',
        name='map_server',
        namespace=namespace,
        output='screen',
        parameters=[configured_params])

    planner_server_cmd = Node(
        package='nav2_planner',
        executable='planner_server',
        name='planner_server',
        namespace=namespace,
        output='screen',
        parameters=[configured_params])

    controller_server_cmd = Node(
        package='nav2_controller',
        executable='controller_server',
        name='controller_server',
        namespace=namespace,
        output='screen',
        parameters=[configured_params])

    bt_navigator_cmd = Node(
        package='nav2_bt_navigator',
        executable='bt_navigator',
        name='bt_navigator',
        namespace=namespace,
        output='screen',
        parameters=[configured_params])

    local_costmap_cmd = Node(
        package='nav2_costmap_2d',
        executable='costmap_server',
        name='local_costmap',
        namespace=namespace,
        output='screen',
        parameters=[configured_params])

    global_costmap_cmd = Node(
        package='nav2_costmap_2d',
        executable='costmap_server',
        name='global_costmap',
        namespace=namespace,
        output='screen',
        parameters=[configured_params])

    lifecycle_manager_cmd = Node(
        package='nav2_lifecycle_manager',
        executable='lifecycle_manager',
        name='lifecycle_manager_navigation',
        namespace=namespace,
        output='screen',
        parameters=[{'use_sim_time': use_sim_time},
                   {'autostart': autostart},
                   {'node_names': ['map_server',
                                   'planner_server',
                                   'controller_server',
                                   'bt_navigator',
                                   'local_costmap',
                                   'global_costmap',
                                   'smoother_server',
                                   'behavior_server',
                                   'waypoint_follower']}])

    # Create the launch description and populate
    ld = LaunchDescription()

    # Declare the launch options
    ld.add_action(declare_namespace_cmd)
    ld.add_action(declare_use_sim_time_cmd)
    ld.add_action(declare_autostart_cmd)
    ld.add_action(declare_params_file_cmd)
    ld.add_action(declare_default_bt_xml_cmd)
    ld.add_action(declare_map_subscribe_transient_local_cmd)

    # Add the actions to launch all of the navigation nodes
    ld.add_action(lifecycle_manager_cmd)
    ld.add_action(map_server_cmd)
    ld.add_action(planner_server_cmd)
    ld.add_action(controller_server_cmd)
    ld.add_action(bt_navigator_cmd)
    ld.add_action(local_costmap_cmd)
    ld.add_action(global_costmap_cmd)

    return ld
```

## Applications: Practical Examples

### Humanoid-Specific Navigation Node

Create a navigation node specifically designed for humanoid robots:

```python
# humanoid_navigation.py
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import PoseStamped, Twist
from nav_msgs.msg import Odometry
from sensor_msgs.msg import LaserScan, Imu
from builtin_interfaces.msg import Duration
from rclpy.qos import QoSProfile, ReliabilityPolicy, HistoryPolicy
import math
import numpy as np

class HumanoidNavigation(Node):
    def __init__(self):
        super().__init__('humanoid_navigation')

        # Declare parameters for humanoid-specific navigation
        self.declare_parameter('step_size_max', 0.3)  # Maximum step size in meters
        self.declare_parameter('stability_margin', 0.1)  # Safety margin for stability
        self.declare_parameter('balance_threshold', 0.05)  # Balance threshold
        self.declare_parameter('walking_speed', 0.3)  # Default walking speed m/s

        # Get parameters
        self.step_size_max = self.get_parameter('step_size_max').value
        self.stability_margin = self.get_parameter('stability_margin').value
        self.balance_threshold = self.get_parameter('balance_threshold').value
        self.walking_speed = self.get_parameter('walking_speed').value

        # Create QoS profile for sensor data
        qos_profile = QoSProfile(
            reliability=ReliabilityPolicy.BEST_EFFORT,
            history=HistoryPolicy.KEEP_LAST,
            depth=10
        )

        # Create subscribers
        self.odom_sub = self.create_subscription(
            Odometry,
            '/odom',
            self.odom_callback,
            10
        )

        self.scan_sub = self.create_subscription(
            LaserScan,
            '/scan',
            self.scan_callback,
            qos_profile
        )

        self.imu_sub = self.create_subscription(
            Imu,
            '/imu',
            self.imu_callback,
            qos_profile
        )

        # Create publisher for velocity commands
        self.cmd_vel_pub = self.create_publisher(Twist, '/cmd_vel', 10)

        # Initialize navigation state
        self.current_pose = None
        self.current_velocity = None
        self.current_balance = None
        self.navigation_goal = None
        self.is_navigating = False

        # Timer for navigation control loop
        self.nav_timer = self.create_timer(0.1, self.navigation_control)

        self.get_logger().info('Humanoid Navigation node initialized')

    def odom_callback(self, msg):
        """Update robot pose from odometry"""
        self.current_pose = msg.pose.pose
        self.current_velocity = msg.twist.twist

    def scan_callback(self, msg):
        """Process laser scan for obstacle detection"""
        # Process scan data to detect obstacles within humanoid navigation path
        pass

    def imu_callback(self, msg):
        """Update balance information from IMU"""
        # Extract orientation and angular velocity for balance assessment
        orientation = msg.orientation
        angular_velocity = msg.angular_velocity

        # Calculate balance metrics
        roll, pitch, yaw = self.quaternion_to_euler(
            orientation.x, orientation.y, orientation.z, orientation.w
        )
        self.current_balance = {
            'roll': roll,
            'pitch': pitch,
            'angular_velocity_x': angular_velocity.x,
            'angular_velocity_y': angular_velocity.y
        }

    def quaternion_to_euler(self, x, y, z, w):
        """Convert quaternion to Euler angles"""
        # Roll (x-axis rotation)
        sinr_cosp = 2 * (w * x + y * z)
        cosr_cosp = 1 - 2 * (x * x + y * y)
        roll = math.atan2(sinr_cosp, cosr_cosp)

        # Pitch (y-axis rotation)
        sinp = 2 * (w * y - z * x)
        if abs(sinp) >= 1:
            pitch = math.copysign(math.pi / 2, sinp)  # Use 90 degrees if out of range
        else:
            pitch = math.asin(sinp)

        # Yaw (z-axis rotation)
        siny_cosp = 2 * (w * z + x * y)
        cosy_cosp = 1 - 2 * (y * y + z * z)
        yaw = math.atan2(siny_cosp, cosy_cosp)

        return roll, pitch, yaw

    def set_navigation_goal(self, x, y, theta=0.0):
        """Set navigation goal for the humanoid robot"""
        goal_pose = PoseStamped()
        goal_pose.header.stamp = self.get_clock().now().to_msg()
        goal_pose.header.frame_id = 'map'
        goal_pose.pose.position.x = x
        goal_pose.pose.position.y = y
        goal_pose.pose.orientation.z = math.sin(theta / 2.0)
        goal_pose.pose.orientation.w = math.cos(theta / 2.0)

        self.navigation_goal = goal_pose
        self.is_navigating = True

    def navigation_control(self):
        """Main navigation control loop for humanoid robot"""
        if not self.is_navigating or not self.current_pose or not self.navigation_goal:
            return

        # Calculate distance to goal
        dx = self.navigation_goal.pose.position.x - self.current_pose.position.x
        dy = self.navigation_goal.pose.position.y - self.current_pose.position.y
        distance_to_goal = math.sqrt(dx * dx + dy * dy)

        # Check if goal is reached
        if distance_to_goal < 0.2:  # 20cm tolerance
            self.stop_navigation()
            self.get_logger().info('Navigation goal reached')
            return

        # Check balance before moving
        if self.current_balance:
            if abs(self.current_balance['roll']) > self.balance_threshold or \
               abs(self.current_balance['pitch']) > self.balance_threshold:
                self.get_logger().warn('Robot is out of balance, stopping navigation')
                self.stop_navigation()
                return

        # Calculate navigation command with humanoid constraints
        cmd_vel = Twist()

        # Calculate desired orientation to goal
        desired_yaw = math.atan2(dy, dx)
        current_yaw = self.quaternion_to_euler(
            self.current_pose.orientation.x,
            self.current_pose.orientation.y,
            self.current_pose.orientation.z,
            self.current_pose.orientation.w
        )[2]

        # Calculate orientation error
        yaw_error = desired_yaw - current_yaw
        # Normalize angle to [-pi, pi]
        while yaw_error > math.pi:
            yaw_error -= 2 * math.pi
        while yaw_error < -math.pi:
            yaw_error += 2 * math.pi

        # Set angular velocity to turn toward goal
        cmd_vel.angular.z = max(min(yaw_error * 1.0, 0.5), -0.5)  # Limit angular velocity

        # Move forward if approximately aligned with goal direction
        if abs(yaw_error) < 0.3:  # 0.3 rad = ~17 degrees
            cmd_vel.linear.x = min(self.walking_speed, distance_to_goal * 0.5)

        # Apply humanoid-specific constraints
        cmd_vel.linear.x = max(min(cmd_vel.linear.x, self.walking_speed), 0.0)
        cmd_vel.linear.y = 0.0  # No sideways movement for basic humanoid

        # Publish navigation command
        self.cmd_vel_pub.publish(cmd_vel)

    def stop_navigation(self):
        """Stop navigation and reset state"""
        cmd_vel = Twist()
        self.cmd_vel_pub.publish(cmd_vel)
        self.is_navigating = False
        self.navigation_goal = None

def main(args=None):
    rclpy.init(args=args)
    humanoid_nav = HumanoidNavigation()

    try:
        # Example: Set a navigation goal
        # humanoid_nav.set_navigation_goal(5.0, 5.0)  # Navigate to (5m, 5m)
        rclpy.spin(humanoid_nav)
    except KeyboardInterrupt:
        pass
    finally:
        humanoid_nav.stop_navigation()
        humanoid_nav.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Advanced Humanoid Navigation with Footstep Planning

Implement more sophisticated navigation considering bipedal constraints:

```python
# humanoid_footstep_navigation.py
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import PoseStamped, Twist, Point
from nav_msgs.msg import Path
from visualization_msgs.msg import Marker, MarkerArray
from builtin_interfaces.msg import Duration
import math
import numpy as np
from scipy.spatial import KDTree

class HumanoidFootstepPlanner(Node):
    def __init__(self):
        super().__init__('humanoid_footstep_planner')

        # Parameters for humanoid-specific navigation
        self.declare_parameter('step_length_max', 0.3)  # Maximum step length
        self.declare_parameter('step_width', 0.2)      # Distance between feet
        self.declare_parameter('step_height', 0.05)    # Foot lift height
        self.declare_parameter('support_polygon_radius', 0.15)  # Support polygon radius

        # Get parameters
        self.step_length_max = self.get_parameter('step_length_max').value
        self.step_width = self.get_parameter('step_width').value
        self.step_height = self.get_parameter('step_height').value
        self.support_polygon_radius = self.get_parameter('support_polygon_radius').value

        # Publishers
        self.footstep_path_pub = self.create_publisher(Path, '/footstep_path', 10)
        self.visualization_pub = self.create_publisher(MarkerArray, '/footstep_visualization', 10)

        # Navigation state
        self.current_left_foot = None
        self.current_right_foot = None
        self.current_body_pose = None
        self.navigation_path = None
        self.footstep_sequence = []

        self.get_logger().info('Humanoid Footstep Planner initialized')

    def plan_footsteps(self, body_path):
        """Plan safe footsteps for the humanoid robot following the body path"""
        if not body_path:
            return []

        footsteps = []
        left_foot = None
        right_foot = None

        # Initialize foot positions relative to the starting body pose
        if len(body_path.poses) > 0:
            start_pose = body_path.poses[0].pose
            # Initialize feet positions - left foot to the left, right foot to the right
            left_foot = Point()
            left_foot.x = start_pose.position.x - self.step_width/2 * math.sin(self.get_yaw_from_quaternion(start_pose.orientation))
            left_foot.y = start_pose.position.y + self.step_width/2 * math.cos(self.get_yaw_from_quaternion(start_pose.orientation))
            left_foot.z = 0.0

            right_foot = Point()
            right_foot.x = start_pose.position.x + self.step_width/2 * math.sin(self.get_yaw_from_quaternion(start_pose.orientation))
            right_foot.y = start_pose.position.y - self.step_width/2 * math.cos(self.get_yaw_from_quaternion(start_pose.orientation))
            right_foot.z = 0.0

        # Plan footsteps along the path
        for i, pose_stamped in enumerate(body_path.poses):
            body_pose = pose_stamped.pose

            # Calculate the desired foot positions based on body pose and step constraints
            target_yaw = self.get_yaw_from_quaternion(body_pose.orientation)

            # Alternate between left and right foot steps
            if i % 2 == 0:  # Plan for left foot
                new_left_foot = self.calculate_next_foot_position(
                    left_foot, right_foot, body_pose, target_yaw, 'left'
                )
                if new_left_foot:
                    footsteps.append(('left', new_left_foot))
                    left_foot = new_left_foot
            else:  # Plan for right foot
                new_right_foot = self.calculate_next_foot_position(
                    right_foot, left_foot, body_pose, target_yaw, 'right'
                )
                if new_right_foot:
                    footsteps.append(('right', new_right_foot))
                    right_foot = new_right_foot

        return footsteps

    def calculate_next_foot_position(self, current_foot, other_foot, body_pose, target_yaw, foot_type):
        """Calculate the next position for the specified foot"""
        # Calculate desired position based on body pose and step constraints
        step_x = self.step_length_max * math.cos(target_yaw)
        step_y = self.step_length_max * math.sin(target_yaw)

        # Calculate new foot position
        new_foot = Point()
        new_foot.x = body_pose.position.x + step_x
        new_foot.y = body_pose.position.y + step_y
        new_foot.z = 0.0  # On the ground

        # Check if this position is valid (not too far from other foot for stability)
        distance_to_other_foot = math.sqrt(
            (new_foot.x - other_foot.x)**2 + (new_foot.y - other_foot.y)**2
        )

        if distance_to_other_foot > 2 * self.step_width:
            # Adjust position to maintain stability
            mid_x = (current_foot.x + other_foot.x) / 2
            mid_y = (current_foot.y + other_foot.y) / 2

            angle_to_other = math.atan2(other_foot.y - mid_y, other_foot.x - mid_x)
            if foot_type == 'left':
                new_foot.x = mid_x + self.step_width * math.cos(angle_to_other + math.pi/2)
                new_foot.y = mid_y + self.step_width * math.sin(angle_to_other + math.pi/2)
            else:
                new_foot.x = mid_x + self.step_width * math.cos(angle_to_other - math.pi/2)
                new_foot.y = mid_y + self.step_width * math.sin(angle_to_other - math.pi/2)

        return new_foot

    def get_yaw_from_quaternion(self, quaternion):
        """Extract yaw angle from quaternion"""
        siny_cosp = 2 * (quaternion.w * quaternion.z + quaternion.x * quaternion.y)
        cosy_cosp = 1 - 2 * (quaternion.y * quaternion.y + quaternion.z * quaternion.z)
        return math.atan2(siny_cosp, cosy_cosp)

    def visualize_footsteps(self, footsteps):
        """Publish visualization markers for the planned footsteps"""
        marker_array = MarkerArray()

        for i, (foot_type, foot_pos) in enumerate(footsteps):
            marker = Marker()
            marker.header.frame_id = "map"
            marker.header.stamp = self.get_clock().now().to_msg()
            marker.ns = "footsteps"
            marker.id = i
            marker.type = Marker.CYLINDER
            marker.action = Marker.ADD

            # Position
            marker.pose.position = foot_pos
            marker.pose.orientation.w = 1.0

            # Scale (footprint)
            marker.scale.x = 0.1  # Diameter
            marker.scale.y = 0.1  # Diameter
            marker.scale.z = 0.01  # Height

            # Color based on foot type
            if foot_type == 'left':
                marker.color.r = 1.0  # Red for left foot
                marker.color.g = 0.0
                marker.color.b = 0.0
            else:
                marker.color.r = 0.0  # Blue for right foot
                marker.color.g = 0.0
                marker.color.b = 1.0
            marker.color.a = 0.8

            marker_array.markers.append(marker)

        self.visualization_pub.publish(marker_array)

def main(args=None):
    rclpy.init(args=args)
    footstep_planner = HumanoidFootstepPlanner()

    try:
        rclpy.spin(footstep_planner)
    except KeyboardInterrupt:
        pass
    finally:
        footstep_planner.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Integration with Isaac ROS Perception

Connect Nav2 with Isaac ROS perception for enhanced navigation:

```python
# isaac_ros_nav2_integration.py
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import PoseStamped, Twist
from sensor_msgs.msg import LaserScan, Image
from vision_msgs.msg import Detection2DArray
from nav_msgs.msg import OccupancyGrid
from std_msgs.msg import Bool
import numpy as np
import math

class IsaacROSNav2Integration(Node):
    def __init__(self):
        super().__init__('isaac_ros_nav2_integration')

        # Create subscribers for Isaac ROS perception data
        self.detection_sub = self.create_subscription(
            Detection2DArray,
            '/object_detections',
            self.detection_callback,
            10
        )

        self.laser_sub = self.create_subscription(
            LaserScan,
            '/scan',
            self.laser_callback,
            10
        )

        # Create publishers for enhanced navigation
        self.safety_cmd_pub = self.create_publisher(Twist, '/safety_cmd_vel', 10)
        self.emergency_stop_pub = self.create_publisher(Bool, '/emergency_stop', 10)

        # Navigation state
        self.detections = []
        self.laser_ranges = []
        self.safety_threshold = 0.5  # Stop distance for safety
        self.humanoid_width = 0.6    # Estimated humanoid width

        self.get_logger().info('Isaac ROS - Nav2 Integration initialized')

    def detection_callback(self, msg):
        """Process object detections from Isaac ROS"""
        self.detections = []

        for detection in msg.detections:
            # Process each detection
            bbox = detection.bbox
            center_x = bbox.center.x
            center_y = bbox.center.y
            width = bbox.size_x
            height = bbox.size_y

            # Convert to world coordinates if needed
            # This would require camera calibration and transformation
            detection_info = {
                'center_x': center_x,
                'center_y': center_y,
                'width': width,
                'height': height,
                'label': detection.results[0].hypothesis.class_id if detection.results else 'unknown',
                'confidence': detection.results[0].hypothesis.score if detection.results else 0.0
            }

            self.detections.append(detection_info)

    def laser_callback(self, msg):
        """Process laser scan data for navigation safety"""
        self.laser_ranges = np.array(msg.ranges)
        # Filter out invalid ranges (inf, nan)
        self.laser_ranges = self.laser_ranges[np.isfinite(self.laser_ranges)]

        # Check for immediate obstacles
        if len(self.laser_ranges) > 0:
            min_distance = np.min(self.laser_ranges)

            if min_distance < self.safety_threshold:
                self.trigger_emergency_stop()
            else:
                self.check_navigation_feasibility()

    def trigger_emergency_stop(self):
        """Trigger emergency stop when obstacles are too close"""
        self.get_logger().warn('Obstacle detected too close, triggering emergency stop')

        # Publish emergency stop command
        stop_msg = Bool()
        stop_msg.data = True
        self.emergency_stop_pub.publish(stop_msg)

        # Publish zero velocity command
        cmd_vel = Twist()
        self.safety_cmd_pub.publish(cmd_vel)

    def check_navigation_feasibility(self):
        """Check if navigation is feasible based on perception data"""
        # Check if path is clear based on laser data
        front_ranges = self.laser_ranges[:len(self.laser_ranges)//4]  # Front quarter
        if len(front_ranges) > 0:
            min_front_distance = np.min(front_ranges)

            if min_front_distance > self.safety_threshold * 2:
                # Path appears clear, can continue with navigation
                pass
            else:
                # Path is partially blocked, slow down or adjust
                self.adjust_navigation_for_obstacles()

    def adjust_navigation_for_obstacles(self):
        """Adjust navigation behavior based on obstacle detection"""
        # Analyze detections to understand obstacle types and positions
        people_count = 0
        obstacle_count = 0

        for detection in self.detections:
            if detection['label'] == 'person' and detection['confidence'] > 0.7:
                people_count += 1
            elif detection['confidence'] > 0.5:
                obstacle_count += 1

        if people_count > 0:
            self.get_logger().info(f'Detected {people_count} people, adjusting navigation')
            # Implement social navigation behavior
            self.apply_social_navigation_rules()
        elif obstacle_count > 0:
            self.get_logger().info(f'Detected {obstacle_count} obstacles, navigating around')
            # Implement obstacle avoidance behavior
            self.apply_obstacle_avoidance()

    def apply_social_navigation_rules(self):
        """Apply social navigation rules when people are detected"""
        # For example, maintain greater distance from people
        # or follow social conventions like passing on the right
        pass

    def apply_obstacle_avoidance(self):
        """Apply obstacle avoidance behavior"""
        # Use laser data to find clear directions
        if len(self.laser_ranges) == 0:
            return

        # Divide laser scan into sectors
        sector_size = len(self.laser_ranges) // 8  # 8 sectors
        sectors = []

        for i in range(8):
            start_idx = i * sector_size
            end_idx = start_idx + sector_size if i < 7 else len(self.laser_ranges)
            sector_ranges = self.laser_ranges[start_idx:end_idx]
            sectors.append(np.min(sector_ranges) if len(sector_ranges) > 0 else float('inf'))

        # Find the sector with the most clearance
        best_sector = np.argmax(sectors)
        best_direction = (best_sector * 45) - 180  # Convert to degrees, center at -180

        # Generate avoidance command
        cmd_vel = Twist()
        if sectors[best_sector] > self.safety_threshold:
            # Move in the direction of the best sector
            cmd_vel.linear.x = 0.2  # Slow movement
            cmd_vel.angular.z = math.radians(best_direction) * 0.1
        else:
            # Stop if no safe direction is found
            cmd_vel.linear.x = 0.0
            cmd_vel.angular.z = 0.0

        self.safety_cmd_pub.publish(cmd_vel)

def main(args=None):
    rclpy.init(args=args)
    integration_node = IsaacROSNav2Integration()

    try:
        rclpy.spin(integration_node)
    except KeyboardInterrupt:
        pass
    finally:
        integration_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Practical Exercise

### Exercise: Implement Humanoid Navigation with Isaac ROS Integration

Create a complete navigation system that integrates:
1. Nav2 for path planning and navigation
2. Isaac ROS for perception and obstacle detection
3. Humanoid-specific constraints for bipedal movement
4. Safety mechanisms for dynamic environments

**Steps:**
1. Set up Nav2 with humanoid-specific parameters
2. Integrate Isaac ROS perception data for enhanced navigation
3. Implement footstep planning for bipedal movement
4. Add safety mechanisms and emergency stop functionality
5. Test in Isaac Sim environment

**Expected Outcome:**
- Functional humanoid navigation system
- Safe obstacle avoidance using perception data
- Stable bipedal movement patterns
- Integration with Isaac Sim for testing

## Performance Optimization

### Navigation Performance Tuning

Optimize navigation performance for humanoid robots:

```yaml
# Performance-tuned Nav2 configuration
controller_server:
  ros__parameters:
    use_sim_time: True
    controller_frequency: 50.0  # Higher frequency for more responsive control
    min_x_velocity_threshold: 0.001
    min_y_velocity_threshold: 0.5
    min_theta_velocity_threshold: 0.001
    progress_checker_plugin: "progress_checker"
    goal_checker_plugin: "goal_checker"
    controller_plugins: ["FollowPath"]

    FollowPath:
      plugin: "nav2_mppi_controller::MPPIController"
      time_steps: 30  # Reduced for faster computation
      model_dt: 0.02  # Higher frequency
      batch_size: 2000  # Larger batch for better optimization
      vx_max: 0.4      # Adjusted for humanoid stability
      wz_max: 0.4      # Adjusted for humanoid turning
```

## Summary

Nav2 provides sophisticated navigation capabilities for humanoid robots:
- Advanced path planning with humanoid-specific constraints
- Integration with perception systems for robust navigation
- Behavior tree framework for flexible navigation behaviors
- Multi-layered costmaps for detailed environmental representation
- Safety mechanisms for dynamic environments

This chapter covered both theoretical concepts and practical implementation of navigation systems specifically designed for humanoid robots, integrating with Isaac ROS perception for enhanced capabilities.