import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Loader } from './components/loader/loader';
import { FormsModule } from '@angular/forms';
import { CustomModelDialog } from './components/custom-model-dialog/custom-model-dialog';

const SHARED_MODULES = [FormsModule ];
@NgModule({
  declarations: [Loader, CustomModelDialog],
  imports: [...SHARED_MODULES, CommonModule],
  exports: [...SHARED_MODULES, Loader],
})
export class SharedModule {}
