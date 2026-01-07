// window.addEventListener('DOMContentLoaded', function () {
//     function toggleFields(toggleLabel, fields) {
//         const firstField = document.querySelector('#id_' + fields[0]);
//         if (!firstField) return;

//         const fieldWrapper = firstField.closest('.form-row, .field-box');
//         if (!fieldWrapper) return;

//         // Create toggle checkbox
//         const toggle = document.createElement('input');
//         toggle.type = 'checkbox';
//         toggle.id = toggleLabel + '-checkbox';
//         toggle.style.marginRight = '8px';

//         // Create label for checkbox
//         const label = document.createElement('label');
//         label.htmlFor = toggle.id;
//         label.style.fontWeight = 'bold';
//         label.style.display = 'block';
//         label.style.marginBottom = '5px';
//         label.textContent = ' Show ' + toggleLabel.replace(/_/g, ' ') + ' fields';
//         label.prepend(toggle);

//         // Insert label above the first field
//         fieldWrapper.parentNode.insertBefore(label, fieldWrapper);

//         function setDisplay(show) {
//             fields.forEach(function (fieldName) {
//                 const el = document.querySelector('#id_' + fieldName);
//                 if (!el) return;

//                 const wrapper = el.closest('.form-row, .field-box');
//                 if (wrapper) {
//                     wrapper.style.display = show ? 'block' : 'none';
//                 }
//             });
//         }

//         setDisplay(false); // Hide fields initially

//         toggle.addEventListener('change', function () {
//             setDisplay(this.checked);
//         });
//     }

//     // Group toggles based on your model fields
//     toggleFields('cibil', ['cibil_min_score', 'cibil_max_score']);
//     toggleFields('loan_amount', ['loan_amount_min', 'loan_amount_max']);
//     toggleFields('age', ['age_min', 'age_max']);
//     toggleFields('salary', ['salary_min', 'salary_max']);
//     toggleFields('tenure_options', ['tenure_options']);
//     toggleFields('location', ['location']);
//     toggleFields('documents_required', ['documents_required']);
// });
