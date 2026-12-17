import { Component, signal } from '@angular/core';
import { SplitBar } from '../../shared/ui/split-bar/split-bar';
import { AbCard } from '../../shared/ui/ab-card/ab-card';
import { Header } from '../../core/header/header';
import { OptionInput } from '../../shared/ui/option-input/option-input';
import { PostRow, PostsTable } from '../../shared/ui/posts-table/posts-table';
import { VoteOption } from '../../shared/ui/vote-option/vote-option';
import { SkeletonCard } from '../../shared/ui/skeleton-card/skeleton-card';
import { LoginModal } from '../../shared/ui/login-modal/login-modal';
import { OptionThumb } from '../../shared/ui/option-thumb/option-thumb';
import {
  SegmentedControl,
  SegmentOption,
} from '../../shared/ui/segmented-control/segmented-control';

@Component({
  selector: 'app-design-system',
  imports: [
    SplitBar,
    AbCard,
    Header,
    OptionInput,
    PostsTable,
    VoteOption,
    SkeletonCard,
    LoginModal,
    OptionThumb,
    SegmentedControl,
  ],
  templateUrl: './design-system.html',
  styleUrl: './design-system.scss',
})
export class DesignSystem {
  testVote = signal<'A' | 'B' | null>('A');
  testType = signal<'photo' | 'text'>('photo');

  typeOptions: SegmentOption<'photo' | 'text'>[] = [
    { value: 'photo', label: 'Photo' },
    { value: 'text', label: 'Text' },
  ];

  jacketA = {
    imageUrl: 'https://picsum.photos/seed/trench/400/500',
    text: null,
    caption: 'Tan trench',
  };
  jacketB = {
    imageUrl: 'https://picsum.photos/seed/bomber/400/500',
    text: null,
    caption: 'Black bomber',
  };
  textOption = { imageUrl: null, text: 'Keep the logo I have now', caption: 'Current' };

  testPosts: PostRow[] = [
    {
      id: 1,
      question: 'Which jacket should I buy for fall?',
      optionA: { imageUrl: 'https://picsum.photos/seed/jacket-a/200', text: null, caption: null },
      optionB: { imageUrl: 'https://picsum.photos/seed/jacket-b/200', text: null, caption: null },
      percentA: 62,
      totalVotes: 128,
      createdAt: '2026-12-11T10:00:00Z',
    },
    {
      id: 2,
      question: 'Which logo feels more trustworthy?',
      optionA: { imageUrl: 'https://picsum.photos/seed/logo/200', text: null, caption: 'New logo' },
      optionB: { imageUrl: null, text: 'Keep the logo I have now', caption: 'Current' },
      percentA: 39,
      totalVotes: 54,
      createdAt: '2026-12-10T09:00:00Z',
    },
    {
      id: 3,
      question: 'Should I take the job offer in another city, or stay where my friends are?',
      optionA: { imageUrl: null, text: 'Take the job', caption: null },
      optionB: { imageUrl: null, text: 'Stay', caption: null },
      percentA: 50,
      totalVotes: 7,
      createdAt: '2026-12-13T08:30:00Z',
    },
  ];
}
