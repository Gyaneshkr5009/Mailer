package com.mailer.writer.controller;

import com.mailer.writer.dto.TransRequest;
import com.mailer.writer.service.TranslatorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/api/translate")
@CrossOrigin("*")
@RequiredArgsConstructor
public class Translator {
    private final TranslatorService translatorService;

    @PostMapping
    public ResponseEntity<String> translateContent(@RequestBody TransRequest transRequest){
        return ResponseEntity.ok(translatorService.getTranslated(transRequest));
    }
}
