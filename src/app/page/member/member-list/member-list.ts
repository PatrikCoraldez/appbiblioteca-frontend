import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { MemberService } from '../../../services/member.service';
import { OptionMenuService } from '../../../observable/option-menu/option-menu.service';

@Component({
  selector: 'app-member-list',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule],
  templateUrl: './member-list.html',
  styleUrl: './member-list.css'
})
export class MemberList implements OnInit {
  private memberService = inject(MemberService);
  private optionMenuService = inject(OptionMenuService);

  listMember: any[] = [];

  ngOnInit(): void {
    this.optionMenuService.setOption('membergetall');

    this.memberService.getAll().subscribe({
      next: (response: any) => {
        this.listMember = response.listMember || [];
      }
    });
  }
}
