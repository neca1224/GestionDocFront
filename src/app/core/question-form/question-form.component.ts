import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-question-form',
  templateUrl: './question-form.component.html',
  styleUrls: ['./question-form.component.css']
})
export class QuestionFormComponent implements OnInit {

  questionForm: FormGroup;

  @Output() formValid = new EventEmitter<boolean>();
  @Output() formValues = new EventEmitter<{ why: string; forWhom: string; forWhat: string }>();
  @Output() closeModal = new EventEmitter<void>();

  constructor(private fb: FormBuilder) {
    this.questionForm = this.fb.group({
      why: ['', [Validators.required, Validators.maxLength(2000)]],
      forWhom: ['', [Validators.required, Validators.maxLength(2000)]],
      forWhat: ['', [Validators.required, Validators.maxLength(2000)]]
    });

    this.questionForm.valueChanges.subscribe(() => {
      this.checkFormValidity();
    });
  }

  ngOnInit(): void {
  }

  checkFormValidity() {
    this.formValid.emit(this.questionForm.valid);
  }

  submitForm() {
    if (this.questionForm.valid) {
      this.formValues.emit(this.questionForm.value);
    }
  }

  close() {
    this.closeModal.emit();
  }

}
