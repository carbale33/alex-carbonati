document.addEventListener('DOMContentLoaded', function() {
    const downloadCvBtn = document.getElementById('download-cv');
    
    if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Show loading state
            const originalHtml = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Download in corso...';
            this.classList.add('loading');
            
            // Create a temporary link to force download
            const link = document.createElement('a');
            link.href = './CV ac2025.pdf';
            link.download = 'Alex_Carbonati_CV.pdf';
            
            // Append to the document
            document.body.appendChild(link);
            
            // Trigger the download
            link.click();
            
            // Clean up
            document.body.removeChild(link);
            
            // Reset button after a short delay
            setTimeout(() => {
                this.innerHTML = originalHtml;
                this.classList.remove('loading');
                
                // Show success message
                const notification = document.createElement('div');
                notification.className = 'notification success';
                notification.textContent = 'Download del CV avviato con successo!';
                document.body.appendChild(notification);
                
                // Remove notification after 3 seconds
                setTimeout(() => {
                    notification.classList.add('fade-out');
                    setTimeout(() => {
                        document.body.removeChild(notification);
                    }, 500);
                }, 3000);
            }, 1000);
        });
    }
});
