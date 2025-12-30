from stl import mesh
import numpy as np

# Define a simple 3D model: A stylized billboard with an abstract circular element
def create_billboard_with_circle():
    # Vertices of the billboard frame (simple rectangle)
    frame = np.array([
        [0, 0, 0], [0, 5, 0], [8, 5, 0], [8, 0, 0],  # Base rectangle
        [0, 0, 0.2], [0, 5, 0.2], [8, 5, 0.2], [8, 0, 0.2]  # Depth
    ])
    
    # Faces of the frame
    frame_faces = np.array([
        [0, 1, 2], [0, 2, 3],  # Front face
        [4, 5, 6], [4, 6, 7],  # Back face
        [0, 1, 5], [0, 5, 4],  # Left side
        [3, 2, 6], [3, 6, 7],  # Right side
        [1, 2, 6], [1, 6, 5],  # Top side
        [0, 3, 7], [0, 7, 4]   # Bottom side
    ])
    
    # Create the mesh for the frame
    billboard_mesh = mesh.Mesh(np.zeros(frame_faces.shape[0], dtype=mesh.Mesh.dtype))
    for i, face in enumerate(frame_faces):
        for j in range(3):
            billboard_mesh.vectors[i][j] = frame[face[j], :]

    # Create an abstract circular element (a torus-like object)
    circle_radius = 1.0
    tube_radius = 0.2
    circle_vertices = []
    circle_faces = []
    resolution = 20  # Number of segments
    for i in range(resolution):
        angle = 2 * np.pi * i / resolution
        next_angle = 2 * np.pi * (i + 1) / resolution

        for j in range(resolution):
            sub_angle = 2 * np.pi * j / resolution
            next_sub_angle = 2 * np.pi * (j + 1) / resolution

            # Compute the vertices
            x1 = (circle_radius + tube_radius * np.cos(sub_angle)) * np.cos(angle)
            y1 = (circle_radius + tube_radius * np.cos(sub_angle)) * np.sin(angle)
            z1 = tube_radius * np.sin(sub_angle)

            x2 = (circle_radius + tube_radius * np.cos(sub_angle)) * np.cos(next_angle)
            y2 = (circle_radius + tube_radius * np.cos(sub_angle)) * np.sin(next_angle)
            z2 = z1

            x3 = (circle_radius + tube_radius * np.cos(next_sub_angle)) * np.cos(angle)
            y3 = (circle_radius + tube_radius * np.cos(next_sub_angle)) * np.sin(angle)
            z3 = tube_radius * np.sin(next_sub_angle)

            # Add the vertices
            circle_vertices.append([x1, y1, z1 + 1])  # Centered above the billboard
            circle_vertices.append([x2, y2, z2 + 1])
            circle_vertices.append([x3, y3, z3 + 1])

            # Define faces
            circle_faces.append([len(circle_vertices) - 3, len(circle_vertices) - 2, len(circle_vertices) - 1])

    # Create the mesh for the circular element
    circle_mesh = mesh.Mesh(np.zeros(len(circle_faces), dtype=mesh.Mesh.dtype))
    for i, face in enumerate(circle_faces):
        for j in range(3):
            circle_mesh.vectors[i][j] = circle_vertices[face[j]]

    # Combine both meshes
    combined_mesh = mesh.Mesh(np.concatenate([billboard_mesh.data, circle_mesh.data]))
    return combined_mesh

# Generate the model and save it
billboard_model = create_billboard_with_circle()
billboard_model.save("billboard_with_circle.stl")
print("3D model saved as 'billboard_with_circle.stl'")
