# Quickstart Guide: Module 3 - The AI-Robot Brain (NVIDIA Isaac™)

## Overview
This guide provides a quick setup and introduction to Module 3 of the Physical AI & Humanoid Robotics textbook, covering NVIDIA Isaac Sim for photorealistic simulation, Isaac ROS for hardware-accelerated perception, and Nav2 for humanoid navigation.

## Prerequisites
- Basic understanding of robotics concepts
- Familiarity with command-line interfaces
- Basic knowledge of ROS 2 (helpful but not required)
- Access to NVIDIA GPU hardware (recommended for optimal performance)

## Environment Setup

### 1. Install NVIDIA Isaac Sim
```bash
# Requirements:
# - NVIDIA GPU with RTX capabilities or better
# - Compatible graphics drivers

# Download Isaac Sim from NVIDIA Developer website
# Follow installation guide at: https://developer.nvidia.com/isaac-sim
# Install with Omniverse support for collaborative features
```

### 2. Verify Isaac Sim Installation
```bash
# Launch Isaac Sim to verify installation
# Test basic simulation capabilities
```

### 3. Install Isaac ROS
```bash
# Requirements:
# - ROS 2 Humble Hawksbill or later
# - NVIDIA GPU with CUDA support

# Install Isaac ROS from NVIDIA package repositories:
sudo apt update
sudo apt install nvidia-isaac-ros
# Or build from source following Isaac ROS documentation
```

### 4. Install Nav2 Navigation Stack
```bash
# Install ROS 2 navigation stack:
sudo apt install ros-humble-navigation2 ros-humble-nav2-bringup
# Install additional humanoid-specific navigation packages
```

## Chapter 1: NVIDIA Isaac Sim

### Creating a Photorealistic Environment
Create a basic scene with photorealistic rendering (save as `isaac_sim_example.py`):

```python
# Example Isaac Sim setup for photorealistic rendering
import omni
from omni.isaac.core import World
from omni.isaac.core.utils.stage import add_reference_to_stage
from omni.isaac.core.utils.carb import set_carb_setting

# Configure rendering settings for photorealism
set_carb_setting("persistent/app/setting/rtxEnabled", True)
set_carb_setting("persistent/app/setting/rtxRendererMode", 2)  # Full RTX

# Create simulation world
world = World(stage_units_in_meters=1.0)

# Add assets and configure lighting
add_reference_to_stage(
    usd_path="path/to/asset.usd",
    prim_path="/World/Asset"
)

# Enable PhysX GPU dynamics for realistic physics
world.scene.enable_gpu_dynamics()

# Simulation loop
for i in range(1000):
    world.step(render=True)
```

### Synthetic Data Generation
Isaac Sim can generate synthetic data for AI training:

```bash
# Generate synthetic datasets with various lighting conditions
python generate_dataset.py --scene basic_office --lighting variations --output /path/to/dataset
```

### Running Photorealistic Simulations
```bash
# Launch Isaac Sim with photorealistic settings
isaac-sim --enable-rtx --quality-level=ultra

# Or with specific scene
isaac-sim --summary /path/to/scene.usd
```

## Chapter 2: Isaac ROS - Hardware-accelerated VSLAM

### Setting up Isaac ROS Perception Pipeline
Create a perception pipeline configuration:

```yaml
# perception_pipeline.yaml
pipeline:
  - name: stereo_rectification
    node: Isaac ROS Stereo Rectification
    hardware_acceleration: gpu
  - name: vslam
    node: Isaac ROS Visual SLAM
    hardware_acceleration: gpu
  - name: object_detection
    node: Isaac ROS Object Detection
    hardware_acceleration: tensor_core
```

### Running Hardware-Accelerated VSLAM
```bash
# Launch Isaac ROS VSLAM with GPU acceleration
ros2 launch isaac_ros_launch vslam.launch.py

# Monitor performance improvements
nvidia-smi
ros2 topic echo /performance_metrics
```

## Chapter 3: Nav2 for Humanoid Navigation

### Humanoid-Specific Navigation Configuration
Configure Nav2 for bipedal movement:

```yaml
# humanoid_nav2_config.yaml
planner_server:
  ros__parameters:
    planner_plugin: "nav2_navfn_planner/NavfnPlanner"
    # Humanoid-specific parameters
    step_size: 0.1  # Smaller steps for bipedal stability
    min_distance: 0.5  # Safety distance for balance

controller_server:
  ros__parameters:
    controller_frequency: 20.0
    controller_plugin: "nav2_regulated_pure_pursuit_controller/RegulatedPurePursuitController"
    # Bipedal-specific control parameters
    speed_limit_scale: 0.6  # Reduced for stability
    lookahead_dist: 0.8

# Humanoid-specific safety and balance layers
local_costmap:
  local_costmap:
    ros__parameters:
      plugins: ["humanoid_footprint_layer", "static_layer", "obstacle_layer"]
```

### Running Humanoid Navigation
```bash
# Launch Nav2 with humanoid configuration
ros2 launch nav2_bringup navigation_launch.py \
  params_file:=/path/to/humanoid_nav2_config.yaml

# Send navigation goal
ros2 run nav2_test_nav goal_pose.py
```

## Integration Example
Combining Isaac Sim, Isaac ROS, and Nav2 for complete AI-robot brain:

```bash
# 1. Launch Isaac Sim with realistic environment
isaac-sim --scene humanoid_lab.usd

# 2. Launch Isaac ROS perception stack
ros2 launch isaac_ros_launch perception.launch.py

# 3. Launch Nav2 navigation with humanoid parameters
ros2 launch nav2_bringup navigation_launch.py

# 4. Run AI decision-making component
ros2 run ai_robot_brain decision_maker.py
```

## Next Steps
- Complete the exercises in each chapter
- Experiment with different rendering quality settings in Isaac Sim
- Test perception pipeline performance with various GPU configurations
- Adapt navigation parameters for different humanoid robot models
- Connect your simulated systems to real AI and control algorithms