import os
import shutil
import random

source_dir = r"C:\Users\User\Desktop\data\character_ocr"
target_dir = r"C:\Users\User\Desktop\atlvms-workspace\models\char-traific\data"

train_dir = os.path.join(target_dir, "train")
test_dir = os.path.join(target_dir, "test")

# Create train and test directories
os.makedirs(train_dir, exist_ok=True)
os.makedirs(test_dir, exist_ok=True)

# Iterate over all classes in the source directory
for class_name in os.listdir(source_dir):
    class_path = os.path.join(source_dir, class_name)
    
    # Check if it's a directory
    if os.path.isdir(class_path):
        # Create class directories in train and test
        os.makedirs(os.path.join(train_dir, class_name), exist_ok=True)
        os.makedirs(os.path.join(test_dir, class_name), exist_ok=True)
        
        # Get all images in the class directory
        images = [f for f in os.listdir(class_path) if os.path.isfile(os.path.join(class_path, f))]
        
        # Shuffle images
        random.seed(42)
        random.shuffle(images)
        
        # Split (80% train, 20% test)
        split_idx = int(0.8 * len(images))
        train_images = images[:split_idx]
        test_images = images[split_idx:]
        
        # Copy to train directory
        for img in train_images:
            shutil.copy(os.path.join(class_path, img), os.path.join(train_dir, class_name, img))
            
        # Copy to test directory
        for img in test_images:
            shutil.copy(os.path.join(class_path, img), os.path.join(test_dir, class_name, img))

print("Dataset split successfully!")
