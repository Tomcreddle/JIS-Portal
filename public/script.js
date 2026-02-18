const WEBHOOK_URL = 'https://infinityw.com/webhook/dayoff-request';

const form = document.getElementById('form');
const checkBtn = document.getElementById('checkBtn');
const loading = document.getElementById('loading');
const alertBox = document.getElementById('alert');

const empId = document.getElementById('empId');
const empName = document.getElementById('empName');
const reqDate = document.getElementById('reqDate');
const reason = document.getElementById('reason');
const notes = document.getElementById('notes');

const today = new Date().toISOString().split('T')[0];
reqDate.setAttribute('min', today);

function showLoading() {
    loading.classList.add('show');
}

function hideLoading() {
    loading.classList.remove('show');
}

function showAlert(type, message) {
    alertBox.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getFormData() {
    return {
        employee_id: empId.value.trim(),
        employee_name: empName.value.trim(),
        request_date: reqDate.value,
        reason: reason.value,
        notes: notes.value.trim(),
        requested_on: new Date().toISOString().split('T')[0]
    };
}

function formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric' 
    });
}

checkBtn.addEventListener('click', async () => {
    if (!empId.value || !reqDate.value) {
        showAlert('error', '<strong>❌ Missing Information</strong><br>Please fill in Employee ID and Request Date.');
        return;
    }

    showLoading();
    alertBox.innerHTML = '';

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'check',
                ...getFormData()
            })
        });

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const result = await response.json();

        if (result.has_conflict) {
            let msg = '<strong>❌ Conflicts Detected</strong><br><ul style="margin: 10px 0; padding-left: 20px;">';
            result.conflicts.forEach(c => {
                msg += `<li><strong>${c.rule}:</strong> ${c.detail}</li>`;
            });
            msg += '</ul>';

            if (result.suggested_dates && result.suggested_dates.length > 0) {
                msg += '<p style="margin-top: 15px;"><strong>📅 Suggested Alternative Dates:</strong></p>';
                msg += '<div class="alt-dates">';
                result.suggested_dates.forEach(date => {
                    msg += `<div class="alt-date" onclick="selectDate('${date}')">${formatDate(date)}</div>`;
                });
                msg += '</div>';
            }

            showAlert('error', msg);
        } else {
            showAlert('success', `<strong>✅ Date Available!</strong><br>No conflicts found for <strong>${formatDate(reqDate.value)}</strong>. You can submit your request.`);
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('error', `<strong>❌ Connection Error</strong><br>Could not connect to server. Please check:<br>• Workflow is ACTIVE in n8n (toggle at top right)<br>• Internet connection is working<br>• Server is reachable<br><br><small>Error: ${error.message}</small>`);
    } finally {
        hideLoading();
    }
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    showLoading();
    alertBox.innerHTML = '';

    try {
        const formData = getFormData();
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'submit',
                ...formData
            })
        });

        if (!response.ok) {
            throw new Error(`Server returned ${response.status}`);
        }

        const result = await response.json();

        if (result.success) {
            showAlert('success', `
                <strong>✅ Request Submitted Successfully!</strong><br>
                Your day off request for <strong>${formatDate(formData.request_date)}</strong> has been submitted.<br><br>
                <div style="margin-top: 10px; padding: 10px; background: rgba(255,255,255,0.3); border-radius: 8px;">
                    <strong>Request Details:</strong><br>
                    Employee: ${formData.employee_name} (${formData.employee_id})<br>
                    Date: ${formatDate(formData.request_date)}<br>
                    Reason: ${formData.reason}
                </div>
                <br>
                <small>You will receive notification when your manager reviews it.</small>
            `);
            form.reset();
        } else {
            showAlert('error', `<strong>❌ Submission Failed</strong><br>${result.message || 'Could not submit your request. Please try again.'}`);
        }
    } catch (error) {
        console.error('Error:', error);
        showAlert('error', `<strong>❌ Connection Error</strong><br>Could not submit your request. Make sure the workflow is active.<br><br><small>Error: ${error.message}</small>`);
    } finally {
        hideLoading();
    }
});

function selectDate(dateStr) {
    reqDate.value = dateStr;
    showAlert('success', `<strong>📅 Date Updated</strong><br>Request date changed to <strong>${formatDate(dateStr)}</strong>. Click "Check Availability" to verify or submit your request.`);
}

window.selectDate = selectDate;

console.log('✅ JISCare Portal Loaded Successfully!');
console.log('🔗 Webhook URL:', WEBHOOK_URL);
console.log('⚠️ Make sure the workflow is ACTIVE in n8n!');