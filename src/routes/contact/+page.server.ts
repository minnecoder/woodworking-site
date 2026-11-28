import { Resend } from 'resend';
import { fail, type RequestEvent } from '@sveltejs/kit';
import { RESEND_API_KEY } from '$app/env/private'; // Import the API key from the environment variables
export const actions = {
	default: async ({ request }: RequestEvent) => {
		const formData = await request.formData();

		const firstName = formData.get('firstName')?.toString().trim();
		const lastName = formData.get('lastName')?.toString().trim();
		const email = formData.get('email')?.toString().trim();
		const phone = formData.get('phone')?.toString().trim();
		const subject = formData.get('subject')?.toString().trim();
		const size = formData.get('size')?.toString().trim();
		const wood = formData.get('wood')?.toString().trim();
		const finish = formData.get('finish')?.toString().trim();
		const budget = formData.get('budget')?.toString().trim();
		const neededBy = formData.get('neededBy')?.toString().trim();
		const delivery = formData.get('delivery')?.toString().trim();
		const message = formData.get('message')?.toString().trim();




		//neededBy and phone are optional fields, so we don't validate them here.


		// Basic validation
		if (!firstName || !lastName || !email || !subject || !size || !wood || !finish || !budget || !delivery || !message) {
			console.log(firstName, lastName, email, subject, size, wood, finish, budget, delivery, message);
			return fail(400, {
				error: 'All fields are required',
				firstName,
				lastName,
				email,
				subject,
				size,
				wood,
				finish,
				budget,
				delivery,
				message
			});
		} else {
			console.log('Form data is valid. Proceeding to send email...');
		}

		if (!RESEND_API_KEY) {
			console.error('RESEND_API_KEY is not configured');
			return fail(500, { error: 'Email service is not configured. Please try again later.' });
		}

		try {
			const resend = new Resend(RESEND_API_KEY);
			const { error } = await resend.emails.send({
				from: 'Contact Form <info@parkintimbercrafts.com>', // Must be from your verified domain in Resend
				to: ['parkintimbercrafts@protonmail.com'], // Your receiving email
				replyTo: email, // So you can reply directly
				subject: `New Contact Form Message from ${firstName} ${lastName}}`,
				html: `
                    <h2>New Contact Form Submission</h2>
                    <p><strong>First Name:</strong> ${firstName}</p>
                    <p><strong>Last Name:</strong> ${lastName}</p>
                    <p><strong>Email:</strong> ${email}</p>
					<p><strong>Phone:</strong> ${phone || 'N/A'}</p>
                    <p><strong>Subject:</strong> ${subject}</p>
					<p><strong>Size:</strong> ${size}</p>
					<p><strong>Wood:</strong> ${wood}</p>
					<p><strong>Finish:</strong> ${finish}</p>
					<p><strong>Budget:</strong> ${budget}</p>
					<p><strong>Needed By:</strong> ${neededBy || 'N/A'}</p>
					<p><strong>Delivery:</strong> ${delivery}</p>
                    <p><strong>Message:</strong>${message}</p>
                    <p>${message.replace(/\n/g, '<br>')}</p>
                `,
				// Optional: text version for better deliverability
				text: `
                    New Contact Form Submission
                    
                    First Name: ${firstName}
                    Last Name: ${lastName}
                    Email: ${email}
                    Subject: ${subject}
                    Message: ${message}
                `
			});

			if (error) {
				console.error('Resend error:', error);
				return fail(500, { error: 'Failed to send email. Please try again later.' });
			}

			return { success: true };
		} catch (err) {
			console.error('Unexpected error:', err);
			return fail(500, { error: 'Something went wrong. Please try again.' });
		}
	}
}
