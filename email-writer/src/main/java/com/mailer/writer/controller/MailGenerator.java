package com.mailer.writer.controller;

import com.mailer.writer.dto.EmailRequest;
import com.mailer.writer.service.MailGeneratorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequestMapping("/api/email")
@RestController
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MailGenerator {

    private final MailGeneratorService mailGeneratorService;

    @PostMapping("/generate")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest){
        String response = mailGeneratorService.generateEmailReply(emailRequest);
        return ResponseEntity.ok(response);
    }
}
