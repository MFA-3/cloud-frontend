import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // ✅ add this

interface StorageNode {
  name: string;
  children?: StorageNode[];
}

@Component({
  selector: 'app-folder-node',
  templateUrl: './folder-node.component.html',
  styleUrls: ['./folder-node.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule] // ✅ include CommonModule
})
export class FolderNodeComponent {
  @Input() node!: StorageNode;
  @Output() remove = new EventEmitter<void>();

  newChildName = '';

  addChild() {
    if (!this.newChildName.trim()) return;
    this.node.children = this.node.children || [];
    this.node.children.push({ name: this.newChildName });
    this.newChildName = '';
  }

  removeChild(index: number) {
    this.node.children?.splice(index, 1);
  }
}
