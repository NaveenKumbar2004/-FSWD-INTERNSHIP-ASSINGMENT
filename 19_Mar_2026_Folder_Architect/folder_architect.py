import os
import shutil
import time
from pathlib import Path

class FolderArchitect:
    def __init__(self, base_path="data"):
        self.base_path = Path(base_path)
        self.base_path.mkdir(exist_ok=True)
    
    def create_folder_structure(self, structure):
        """Create nested folder structure from dictionary"""
        for folder_name, subfolders in structure.items():
            folder_path = self.base_path / folder_name
            folder_path.mkdir(exist_ok=True)
            
            if isinstance(subfolders, dict):
                self._create_subfolders(folder_path, subfolders)
            elif isinstance(subfolders, list):
                for subfolder in subfolders:
                    (folder_path / subfolder).mkdir(exist_ok=True)
    
    def _create_subfolders(self, parent_path, structure):
        """Recursively create subfolders"""
        for folder_name, subfolders in structure.items():
            folder_path = parent_path / folder_name
            folder_path.mkdir(exist_ok=True)
            
            if isinstance(subfolders, dict):
                self._create_subfolders(folder_path, subfolders)
            elif isinstance(subfolders, list):
                for subfolder in subfolders:
                    (folder_path / subfolder).mkdir(exist_ok=True)
    
    def retrieve_data(self, source_path, destination_path):
        """Copy data with retry mechanism"""
        source = Path(source_path)
        destination = Path(destination_path)
        
        max_retries = 3
        for attempt in range(max_retries):
            try:
                if source.is_file():
                    shutil.copy2(source, destination)
                    print(f"File copied: {source} -> {destination}")
                    return True
                elif source.is_dir():
                    shutil.copytree(source, destination, dirs_exist_ok=True)
                    print(f"Directory copied: {source} -> {destination}")
                    return True
            except (PermissionError, OSError) as e:
                print(f"Attempt {attempt + 1} failed: {e}")
                if attempt < max_retries - 1:
                    print("Waiting a few seconds and trying again...")
                    time.sleep(2)
                else:
                    print("Max retries reached. Operation failed.")
                    return False
        return False
    
    def organize_files_by_extension(self, folder_path):
        """Organize files in a folder by their extensions"""
        folder = Path(folder_path)
        if not folder.exists():
            print(f"Folder {folder_path} does not exist")
            return
        
        extensions = {}
        for file_path in folder.iterdir():
            if file_path.is_file():
                ext = file_path.suffix.lower() or 'no_extension'
                if ext not in extensions:
                    extensions[ext] = []
                extensions[ext].append(file_path)
        
        for ext, files in extensions.items():
            ext_folder = folder / f"{ext[1: if ext.startswith('.') else 0:]}_files"
            ext_folder.mkdir(exist_ok=True)
            
            for file_path in files:
                try:
                    shutil.move(str(file_path), str(ext_folder / file_path.name))
                    print(f"Moved: {file_path.name} -> {ext_folder.name}/")
                except Exception as e:
                    print(f"Error moving {file_path.name}: {e}")
    
    def get_folder_info(self, folder_path):
        """Get detailed information about a folder"""
        folder = Path(folder_path)
        if not folder.exists():
            return "Folder does not exist"
        
        info = {
            'name': folder.name,
            'path': str(folder.absolute()),
            'size': 0,
            'file_count': 0,
            'folder_count': 0,
            'files': [],
            'subfolders': []
        }
        
        for item in folder.iterdir():
            if item.is_file():
                info['file_count'] += 1
                info['size'] += item.stat().st_size
                info['files'].append({
                    'name': item.name,
                    'size': item.stat().st_size,
                    'extension': item.suffix
                })
            elif item.is_dir():
                info['folder_count'] += 1
                info['subfolders'].append(item.name)
        
        return info

def main():
    architect = FolderArchitect()
    
    # Example usage
    print("=== Folder Architect ===")
    
    # Create a sample folder structure
    sample_structure = {
        'projects': {
            'web_development': ['html', 'css', 'javascript'],
            'data_science': ['python', 'jupyter', 'datasets'],
            'mobile_apps': ['android', 'ios']
        },
        'documents': {
            'work': ['reports', 'presentations'],
            'personal': ['notes', 'photos']
        }
    }
    
    print("\n1. Creating folder structure...")
    architect.create_folder_structure(sample_structure)
    print("Folder structure created successfully!")
    
    # Create some sample files to organize
    print("\n2. Creating sample files...")
    sample_files = [
        'data/sample.txt',
        'data/document.pdf',
        'data/image.jpg',
        'data/script.py',
        'data/data.csv'
    ]
    
    for file_path in sample_files:
        Path(file_path).parent.mkdir(parents=True, exist_ok=True)
        with open(file_path, 'w') as f:
            f.write(f"Sample content for {Path(file_path).name}")
    
    print("Sample files created!")
    
    # Organize files by extension
    print("\n3. Organizing files by extension...")
    architect.organize_files_by_extension('data')
    
    # Get folder information
    print("\n4. Getting folder information...")
    info = architect.get_folder_info('data')
    print(f"Folder: {info['name']}")
    print(f"Total files: {info['file_count']}")
    print(f"Total subfolders: {info['folder_count']}")
    print(f"Total size: {info['size']} bytes")
    
    # Demonstrate data retrieval with retry
    print("\n5. Testing data retrieval with retry mechanism...")
    source_file = 'data/txt_files/sample.txt'
    dest_file = 'data/copied_sample.txt'
    
    if architect.retrieve_data(source_file, dest_file):
        print("Data retrieval successful!")
    else:
        print("Data retrieval failed!")

if __name__ == "__main__":
    main()
