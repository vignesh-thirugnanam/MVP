package com.localhelp;

import static org.junit.jupiter.api.Assertions.assertNotNull;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.localhelp.controller.AdminController;

@SpringBootTest
class LocalhelpApplicationTests {
	
	@Autowired AdminController adminController;

	@Test
	void contextLoads() {
		 assertNotNull(adminController);
	}

}
