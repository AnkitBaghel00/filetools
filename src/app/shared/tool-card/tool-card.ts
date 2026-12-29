import { Component, input } from '@angular/core';
import { Tool } from '../../models/tool';
import { RouterLink } from '@angular/router';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  imports: [RouterLink,NgTemplateOutlet],
  selector: 'app-tool-card',
  styleUrl: './tool-card.css',
  templateUrl: './tool-card.html',
  host: { class: 'block' },
})
export class ToolCard {
  tool = input.required<Tool>();
}
